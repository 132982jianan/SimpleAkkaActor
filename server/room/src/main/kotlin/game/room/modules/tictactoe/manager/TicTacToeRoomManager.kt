package game.room.modules.tictactoe.manager

import com.google.protobuf.Message
import game.common.db.DbTicTacToeRecord
import game.common.modules.chat.config.ChatConfigModule
import game.common.modules.id.IdService
import game.common.modules.tictactoe.TicTacToeRecordService
import game.common.nacos.NodeId
import game.common.proto.ClientMsgProtocol
import game.common.rpc.Cluster
import game.common.service.IService
import game.common.service.SingletonFactory
import game.common.time.GameClock
import game.proto.ChatChannel
import game.proto.ChatMessage
import game.proto.ChatMessagePush
import game.proto.ErrorCode
import game.proto.TicTacToeDrawOfferPush
import game.proto.TicTacToeDrawResultPush
import game.proto.TicTacToeGameOverPush
import game.proto.TicTacToeGameOverReason
import game.proto.TicTacToeMovePush
import game.proto.TicTacToePiece
import game.proto.TicTacToePlayerStatusPush
import game.room.modules.tictactoe.actor.TicTacToeRoomActor
import game.room.modules.tictactoe.actor.TicTacToeRoomActorState
import game.room.modules.tictactoe.model.TicTacToeBoard
import game.rpc.proto.CenterRemoveTicTacToeRoomAsk
import game.rpc.proto.GamePushPlayerAsk
import game.rpc.proto.GameTicTacToeSettleAsk
import game.rpc.proto.RoomShutdownAnswer
import game.rpc.proto.RoomShutdownAsk
import game.rpc.proto.RoomTicTacToeChatAnswer
import game.rpc.proto.RoomTicTacToeChatAsk
import game.rpc.proto.RoomTicTacToeCreateAnswer
import game.rpc.proto.RoomTicTacToeCreateAsk
import game.rpc.proto.RoomTicTacToeDrawOfferAnswer
import game.rpc.proto.RoomTicTacToeDrawOfferAsk
import game.rpc.proto.RoomTicTacToeDrawRespondAnswer
import game.rpc.proto.RoomTicTacToeDrawRespondAsk
import game.rpc.proto.RoomTicTacToeMoveAnswer
import game.rpc.proto.RoomTicTacToeMoveAsk
import game.rpc.proto.RoomTicTacToeOfflineAnswer
import game.rpc.proto.RoomTicTacToeOfflineAsk
import game.rpc.proto.RoomTicTacToeReconnectAnswer
import game.rpc.proto.RoomTicTacToeReconnectAsk
import game.rpc.proto.RoomTicTacToeResignAnswer
import game.rpc.proto.RoomTicTacToeResignAsk
import io.github.oshai.kotlinlogging.KotlinLogging

private val logger = KotlinLogging.logger {}

/*
 功能：井字棋房间核心状态机与对局逻辑管理器，所有方法在 TicTacToeRoomActor 邮箱内串行执行。
 */
class TicTacToeRoomManager : IService {
    private val idService: IdService
        get() = SingletonFactory.getInst(IdService::class.java)

    private val ticTacToeRecordService: TicTacToeRecordService
        get() = SingletonFactory.getInst(TicTacToeRecordService::class.java)

    /*
     功能：处理创建井字棋房间请求，初始化棋盘并立即向双方下发开局全量快照。
     */
    suspend fun handleRoomCreate(
        ticTacToeRoomActor: TicTacToeRoomActor,
        ask: RoomTicTacToeCreateAsk,
    ): RoomTicTacToeCreateAnswer {
        val board = TicTacToeBoard(
            roomId = ask.roomId,
            xPlayerId = ask.xPlayerId,
            xNickname = ask.xNickname,
            xGameNodeId = ask.xGameNodeId,
            oPlayerId = ask.oPlayerId,
            oNickname = ask.oNickname,
            oGameNodeId = ask.oGameNodeId,
            startedAtMillis = GameClock.nowMillis(),
        )
        ticTacToeRoomActor.state = TicTacToeRoomActorState(board)
        val snapshotPush = board.buildSnapshotPush()
        pushToBoth(board, snapshotPush)
        logger.info {
            "井字棋房间创建成功: roomId=${board.roomId}, x=${board.xPlayerId}(${board.xNickname}), o=${board.oPlayerId}(${board.oNickname})"
        }
        return RoomTicTacToeCreateAnswer.newBuilder().setOk(true).build()
    }

    /*
     功能：处理玩家落子请求，校验回合与落点、广播落子并按需触发终局结算。
     */
    suspend fun handleRoomMove(
        ticTacToeRoomActor: TicTacToeRoomActor,
        ask: RoomTicTacToeMoveAsk,
    ): RoomTicTacToeMoveAnswer {
        val board = ticTacToeRoomActor.state.board
        if (board.finished) {
            return RoomTicTacToeMoveAnswer.newBuilder().setCode(ErrorCode.TicTacToeRoomFinished).build()
        }
        if (!board.containsPlayer(ask.playerId)) {
            return RoomTicTacToeMoveAnswer.newBuilder().setCode(ErrorCode.TicTacToeNotInRoom).build()
        }
        val piece = board.pieceOf(ask.playerId)
        if (board.currentTurn != piece) {
            return RoomTicTacToeMoveAnswer.newBuilder().setCode(ErrorCode.TicTacToeNotYourTurn).build()
        }
        if (ask.index !in 0..8) {
            return RoomTicTacToeMoveAnswer.newBuilder().setCode(ErrorCode.TicTacToeInvalidCell).build()
        }
        if (board.cells[ask.index] != 0) {
            return RoomTicTacToeMoveAnswer.newBuilder().setCode(ErrorCode.TicTacToeCellOccupied).build()
        }

        val (gameOverReason, winningLine) = board.applyMove(ask.index, piece)
        val movePush = TicTacToeMovePush.newBuilder()
            .setRoomId(board.roomId)
            .setPlayerId(ask.playerId)
            .setPiece(piece)
            .setIndex(ask.index)
            .setMoveCount(board.moveCount)
            .setNextTurn(board.currentTurn)
            .build()
        pushToBoth(board, movePush)

        if (gameOverReason != null) {
            val winnerPiece = if (gameOverReason == TicTacToeGameOverReason.ReasonThreeInRow) {
                piece
            } else {
                TicTacToePiece.PieceNone
            }
            val winnerPlayerId = if (gameOverReason == TicTacToeGameOverReason.ReasonThreeInRow) {
                ask.playerId
            } else {
                0L
            }
            settleAndCloseRoom(ticTacToeRoomActor, board, winnerPiece, winnerPlayerId, gameOverReason, winningLine)
        }
        return RoomTicTacToeMoveAnswer.newBuilder().setCode(ErrorCode.ErrOk).build()
    }

    /*
     功能：处理玩家主动认输请求，直接判定对手获胜并触发终局结算。
     */
    suspend fun handleRoomResign(
        ticTacToeRoomActor: TicTacToeRoomActor,
        ask: RoomTicTacToeResignAsk,
    ): RoomTicTacToeResignAnswer {
        val board = ticTacToeRoomActor.state.board
        if (board.finished) {
            return RoomTicTacToeResignAnswer.newBuilder().setCode(ErrorCode.TicTacToeRoomFinished).build()
        }
        if (!board.containsPlayer(ask.playerId)) {
            return RoomTicTacToeResignAnswer.newBuilder().setCode(ErrorCode.TicTacToeNotInRoom).build()
        }
        val winnerId = board.opponentOf(ask.playerId)
        val winnerPiece = board.pieceOf(winnerId)
        board.finished = true
        board.currentTurn = TicTacToePiece.PieceNone
        settleAndCloseRoom(
            ticTacToeRoomActor = ticTacToeRoomActor,
            board = board,
            winnerPiece = winnerPiece,
            winnerPlayerId = winnerId,
            reason = TicTacToeGameOverReason.ReasonResign,
            winningLine = emptyList(),
        )
        return RoomTicTacToeResignAnswer.newBuilder().setCode(ErrorCode.ErrOk).build()
    }

    /*
     功能：处理玩家发起求和请求，向对手推送求和弹窗通知。
     */
    suspend fun handleRoomOfferDraw(
        ticTacToeRoomActor: TicTacToeRoomActor,
        ask: RoomTicTacToeDrawOfferAsk,
    ): RoomTicTacToeDrawOfferAnswer {
        val board = ticTacToeRoomActor.state.board
        if (board.finished) {
            return RoomTicTacToeDrawOfferAnswer.newBuilder().setCode(ErrorCode.TicTacToeRoomFinished).build()
        }
        if (!board.containsPlayer(ask.playerId)) {
            return RoomTicTacToeDrawOfferAnswer.newBuilder().setCode(ErrorCode.TicTacToeNotInRoom).build()
        }
        if (board.drawOfferPlayerId != 0L) {
            return RoomTicTacToeDrawOfferAnswer.newBuilder().setCode(ErrorCode.TicTacToeDrawAlreadyPending).build()
        }
        board.drawOfferPlayerId = ask.playerId
        val opponentId = board.opponentOf(ask.playerId)
        val offerPush = TicTacToeDrawOfferPush.newBuilder()
            .setRoomId(board.roomId)
            .setFromPlayerId(ask.playerId)
            .setFromNickname(board.nicknameOf(ask.playerId))
            .build()
        pushToPlayer(board, opponentId, offerPush)
        return RoomTicTacToeDrawOfferAnswer.newBuilder().setCode(ErrorCode.ErrOk).build()
    }

    /*
     功能：处理对手回应求和请求，同意则直接协议和棋结算，拒绝则清空求和态并通知双方。
     */
    suspend fun handleRoomRespondDraw(
        ticTacToeRoomActor: TicTacToeRoomActor,
        ask: RoomTicTacToeDrawRespondAsk,
    ): RoomTicTacToeDrawRespondAnswer {
        val board = ticTacToeRoomActor.state.board
        if (board.finished) {
            return RoomTicTacToeDrawRespondAnswer.newBuilder().setCode(ErrorCode.TicTacToeRoomFinished).build()
        }
        if (!board.containsPlayer(ask.playerId)) {
            return RoomTicTacToeDrawRespondAnswer.newBuilder().setCode(ErrorCode.TicTacToeNotInRoom).build()
        }
        if (board.drawOfferPlayerId == 0L) {
            return RoomTicTacToeDrawRespondAnswer.newBuilder().setCode(ErrorCode.TicTacToeDrawNotPending).build()
        }
        if (board.drawOfferPlayerId == ask.playerId) {
            return RoomTicTacToeDrawRespondAnswer.newBuilder().setCode(ErrorCode.TicTacToeDrawSelfRespond).build()
        }

        board.drawOfferPlayerId = 0L
        if (ask.accept) {
            board.finished = true
            board.currentTurn = TicTacToePiece.PieceNone
            settleAndCloseRoom(
                ticTacToeRoomActor = ticTacToeRoomActor,
                board = board,
                winnerPiece = TicTacToePiece.PieceNone,
                winnerPlayerId = 0L,
                reason = TicTacToeGameOverReason.ReasonDrawAgreed,
                winningLine = emptyList(),
            )
        } else {
            val resultPush = TicTacToeDrawResultPush.newBuilder()
                .setRoomId(board.roomId)
                .setAccepted(false)
                .setByPlayerId(ask.playerId)
                .build()
            pushToBoth(board, resultPush)
        }
        return RoomTicTacToeDrawRespondAnswer.newBuilder().setCode(ErrorCode.ErrOk).build()
    }

    /*
     功能：处理房内聊天消息，写入内存近 50 条缓存并推送给对局双方。
     */
    suspend fun handleRoomSendChat(
        ticTacToeRoomActor: TicTacToeRoomActor,
        ask: RoomTicTacToeChatAsk,
    ): RoomTicTacToeChatAnswer {
        val board = ticTacToeRoomActor.state.board
        if (!board.containsPlayer(ask.senderId)) {
            return RoomTicTacToeChatAnswer.newBuilder().setCode(ErrorCode.ChatNotInRoom).build()
        }
        val content = ask.content.trim()
        if (content.isEmpty()) {
            return RoomTicTacToeChatAnswer.newBuilder().setCode(ErrorCode.ChatContentEmpty).build()
        }
        if (content.length > ChatConfigModule.chatMaxContentLen) {
            return RoomTicTacToeChatAnswer.newBuilder().setCode(ErrorCode.ChatContentTooLong).build()
        }

        val chatMessage = ChatMessage.newBuilder()
            .setMsgUid(idService.newChatId())
            .setChannel(ChatChannel.ChatRoom)
            .setSenderId(ask.senderId)
            .setSenderName(ask.senderName)
            .setTargetId(board.roomId)
            .setContent(content)
            .setTimestamp(GameClock.nowMillis())
            .setSectorId(ask.sectorId)
            .build()
        board.appendChat(chatMessage, ChatConfigModule.chatHistoryLimit)
        val push = ChatMessagePush.newBuilder().setMessage(chatMessage).build()
        pushToBoth(board, push)
        return RoomTicTacToeChatAnswer.newBuilder().setCode(ErrorCode.ErrOk).build()
    }

    /*
     功能：处理玩家掉线通知，仅更新在线态并告知对手，绝不判负绝不毁房。
     */
    suspend fun handleRoomPlayerOffline(
        ticTacToeRoomActor: TicTacToeRoomActor,
        ask: RoomTicTacToeOfflineAsk,
    ): RoomTicTacToeOfflineAnswer {
        val board = ticTacToeRoomActor.state.board
        if (board.finished || !board.containsPlayer(ask.playerId)) {
            return RoomTicTacToeOfflineAnswer.newBuilder().setOk(false).build()
        }
        board.updateOnline(ask.playerId, online = false)
        val opponentId = board.opponentOf(ask.playerId)
        val statusPush = TicTacToePlayerStatusPush.newBuilder()
            .setRoomId(board.roomId)
            .setPlayerId(ask.playerId)
            .setOnline(false)
            .build()
        pushToPlayer(board, opponentId, statusPush)
        return RoomTicTacToeOfflineAnswer.newBuilder().setOk(true).build()
    }

    /*
     功能：处理玩家重连请求，更新最新 Game 节点路由、通知对手并下发全量棋盘快照恢复续弈。
     */
    suspend fun handleRoomPlayerReconnect(
        ticTacToeRoomActor: TicTacToeRoomActor,
        ask: RoomTicTacToeReconnectAsk,
    ): RoomTicTacToeReconnectAnswer {
        val board = ticTacToeRoomActor.state.board
        if (board.finished || !board.containsPlayer(ask.playerId)) {
            return RoomTicTacToeReconnectAnswer.newBuilder().setOk(false).build()
        }
        board.updateOnline(
            playerId = ask.playerId,
            online = true,
            newNickname = ask.nickname,
            newGameNodeId = ask.newGameNodeId,
        )
        val opponentId = board.opponentOf(ask.playerId)
        val statusPush = TicTacToePlayerStatusPush.newBuilder()
            .setRoomId(board.roomId)
            .setPlayerId(ask.playerId)
            .setOnline(true)
            .build()
        pushToPlayer(board, opponentId, statusPush)
        pushToPlayer(board, ask.playerId, board.buildSnapshotPush())
        return RoomTicTacToeReconnectAnswer.newBuilder().setOk(true).build()
    }

    /*
     功能：处理 Room 节点优雅停服广播，通知 Center 清理纯内存房间路由并停止 Actor。
     */
    suspend fun handleRoomShutdown(
        ticTacToeRoomActor: TicTacToeRoomActor,
        ask: RoomShutdownAsk,
    ): RoomShutdownAnswer {
        if (ticTacToeRoomActor.hasState()) {
            val board = ticTacToeRoomActor.state.board
            if (!board.finished) {
                board.finished = true
                Cluster.postCenter { stub ->
                    stub.removeTicTacToeRoom(
                        CenterRemoveTicTacToeRoomAsk.newBuilder()
                            .setRoomId(board.roomId)
                            .addPlayerIds(board.xPlayerId)
                            .addPlayerIds(board.oPlayerId)
                            .build(),
                    )
                }
            }
        }
        ticTacToeRoomActor.close()
        return RoomShutdownAnswer.newBuilder().setOk(true).build()
    }

    private suspend fun settleAndCloseRoom(
        ticTacToeRoomActor: TicTacToeRoomActor,
        board: TicTacToeBoard,
        winnerPiece: TicTacToePiece,
        winnerPlayerId: Long,
        reason: TicTacToeGameOverReason,
        winningLine: List<Int>,
    ) {
        val endedAtInstant = GameClock.now()
        val endedAtMillis = endedAtInstant.toEpochMilliseconds()

        // 1. 推送终局结算通知给双方客户端
        val gameOverPush = TicTacToeGameOverPush.newBuilder()
            .setRoomId(board.roomId)
            .setWinnerPiece(winnerPiece)
            .setWinnerPlayerId(winnerPlayerId)
            .setReason(reason)
            .addAllWinningLine(winningLine)
            .setTotalMoves(board.moveCount)
            .setEndedAtMillis(endedAtMillis)
            .build()
        pushToBoth(board, gameOverPush)

        // 2. 归档终局战绩文档到 MongoDB
        try {
            val recordId = idService.newTicTacToeRecordId()
            ticTacToeRecordService.saveRecord(
                DbTicTacToeRecord(
                    _id = recordId,
                    roomId = board.roomId,
                    playerIds = listOf(board.xPlayerId, board.oPlayerId),
                    xPlayerId = board.xPlayerId,
                    xNickname = board.xNickname,
                    oPlayerId = board.oPlayerId,
                    oNickname = board.oNickname,
                    winnerPlayerId = winnerPlayerId,
                    winnerPiece = winnerPiece.number,
                    reason = reason.number,
                    totalMoves = board.moveCount,
                    startedAt = kotlin.time.Instant.fromEpochMilliseconds(board.startedAtMillis),
                    endedAt = endedAtInstant,
                ),
            )
        } catch (exception: Throwable) {
            logger.error(exception) { "归档井字棋战绩记录失败: roomId=${board.roomId}" }
        }

        // 3. 经 gRPC 回调双方 Game 更新玩家胜负平战绩并解绑房间
        notifySettleToGame(board, board.xPlayerId, winnerPiece, winnerPlayerId, reason, endedAtMillis)
        notifySettleToGame(board, board.oPlayerId, winnerPiece, winnerPlayerId, reason, endedAtMillis)

        // 4. 通知 Center 清理纯内存房间路由并自毁当前房间 Akka Actor
        Cluster.postCenter { stub ->
            stub.removeTicTacToeRoom(
                CenterRemoveTicTacToeRoomAsk.newBuilder()
                    .setRoomId(board.roomId)
                    .addPlayerIds(board.xPlayerId)
                    .addPlayerIds(board.oPlayerId)
                    .build(),
            )
        }
        ticTacToeRoomActor.close()
        logger.info {
            "井字棋对局结束并关闭房间: roomId=${board.roomId}, winner=$winnerPlayerId, reason=$reason, moves=${board.moveCount}"
        }
    }

    private fun notifySettleToGame(
        board: TicTacToeBoard,
        playerId: Long,
        winnerPiece: TicTacToePiece,
        winnerPlayerId: Long,
        reason: TicTacToeGameOverReason,
        endedAtMillis: Long,
    ) {
        val outcome = when {
            winnerPlayerId == 0L -> 3
            winnerPlayerId == playerId -> 1
            else -> 2
        }
        val settleAsk = GameTicTacToeSettleAsk.newBuilder()
            .setPlayerId(playerId)
            .setRoomId(board.roomId)
            .setOutcome(outcome)
            .setWinnerPiece(winnerPiece)
            .setWinnerPlayerId(winnerPlayerId)
            .setReason(reason)
            .setEndedAtMillis(endedAtMillis)
            .build()
        val targetGameNodeId = board.gameNodeIdOf(playerId)
        Cluster.postGame(NodeId(targetGameNodeId)) { stub ->
            stub.notifyTicTacToeSettle(settleAsk)
        }
    }

    private fun pushToBoth(board: TicTacToeBoard, message: Message) {
        pushToPlayer(board, board.xPlayerId, message)
        pushToPlayer(board, board.oPlayerId, message)
    }

    private fun pushToPlayer(board: TicTacToeBoard, playerId: Long, message: Message) {
        val msgId = ClientMsgProtocol.resolveOutboundMsgId(message)
        val pushAsk = GamePushPlayerAsk.newBuilder()
            .setPlayerId(playerId)
            .setMsgId(msgId)
            .setBody(message.toByteString())
            .build()
        val gameNodeId = board.gameNodeIdOf(playerId)
        Cluster.postGame(NodeId(gameNodeId)) { stub ->
            stub.pushToPlayer(pushAsk)
        }
    }
}
