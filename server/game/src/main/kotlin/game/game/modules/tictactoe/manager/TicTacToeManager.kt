package game.game.modules.tictactoe.manager

import game.common.context.NodeContext
import game.common.db.model.TicTacToePlayerStats
import game.common.modules.tictactoe.TicTacToeRecordService
import game.common.mongo.Db
import game.common.nacos.NodeId
import game.common.rpc.Cluster
import game.common.service.IService
import game.common.service.SingletonFactory
import game.game.modules.player.PlayerService
import game.game.modules.player.actor.PlayerActor
import game.proto.ErrorCode
import game.proto.TicTacToeDrawOfferReq
import game.proto.TicTacToeDrawOfferResp
import game.proto.TicTacToeDrawRespondReq
import game.proto.TicTacToeDrawRespondResp
import game.proto.TicTacToeGameOverReason
import game.proto.TicTacToeMatchCancelReq
import game.proto.TicTacToeMatchCancelResp
import game.proto.TicTacToeMatchStartReq
import game.proto.TicTacToeMatchStartResp
import game.proto.TicTacToeMatchSuccessPush
import game.proto.TicTacToeMoveReq
import game.proto.TicTacToeMoveResp
import game.proto.TicTacToePiece
import game.proto.TicTacToeRecordBrief
import game.proto.TicTacToeRecordListReq
import game.proto.TicTacToeRecordListResp
import game.proto.TicTacToeResignReq
import game.proto.TicTacToeResignResp
import game.rpc.proto.CenterTicTacToeMatchCancelAsk
import game.rpc.proto.CenterTicTacToeMatchStartAsk
import game.rpc.proto.GameTicTacToeMatchSuccessAnswer
import game.rpc.proto.GameTicTacToeMatchSuccessAsk
import game.rpc.proto.GameTicTacToeSettleAnswer
import game.rpc.proto.GameTicTacToeSettleAsk
import game.rpc.proto.RoomTicTacToeDrawOfferAsk
import game.rpc.proto.RoomTicTacToeDrawRespondAsk
import game.rpc.proto.RoomTicTacToeMoveAsk
import game.rpc.proto.RoomTicTacToeResignAsk

/*
 功能：Game 侧井字棋业务管理器，处理匹配、取消匹配、对局操作转发、历史战绩查询以及匹配成功与终局结算回调。
 */
class TicTacToeManager : IService {
    private val playerService: PlayerService
        get() = SingletonFactory.getInst(PlayerService::class.java)

    private val ticTacToeRecordService: TicTacToeRecordService
        get() = SingletonFactory.getInst(TicTacToeRecordService::class.java)

    /*
     功能：处理玩家发起井字棋匹配请求，校验状态后经 gRPC 投递 Center。
     */
    suspend fun handleMatchStart(playerActor: PlayerActor, request: TicTacToeMatchStartReq) {
        val state = playerActor.state
        if (state.isInRoom()) {
            playerService.sendToPlayer(
                playerActor,
                TicTacToeMatchStartResp.newBuilder().setCode(ErrorCode.TicTacToeAlreadyInRoom).build(),
            )
            return
        }
        if (state.matchingTicTacToe) {
            playerService.sendToPlayer(
                playerActor,
                TicTacToeMatchStartResp.newBuilder().setCode(ErrorCode.TicTacToeAlreadyMatching).build(),
            )
            return
        }

        state.matchingTicTacToe = true
        val answer = Cluster.callCenter { stub ->
            stub.ticTacToeMatchStart(
                CenterTicTacToeMatchStartAsk.newBuilder()
                    .setPlayerId(state.playerId)
                    .setNickname(state.dbPlayer.nickname)
                    .setGameNodeId(NodeContext.selfNodeIdValue)
                    .build(),
            )
        }
        val code = answer?.code ?: ErrorCode.ErrServiceUnavailable
        if (code != ErrorCode.ErrOk) {
            state.matchingTicTacToe = false
        }
        playerService.sendToPlayer(playerActor, TicTacToeMatchStartResp.newBuilder().setCode(code).build())
    }

    /*
     功能：处理玩家取消井字棋匹配请求。
     */
    suspend fun handleMatchCancel(playerActor: PlayerActor, request: TicTacToeMatchCancelReq) {
        val state = playerActor.state
        if (!state.matchingTicTacToe) {
            playerService.sendToPlayer(
                playerActor,
                TicTacToeMatchCancelResp.newBuilder().setCode(ErrorCode.TicTacToeNotMatching).build(),
            )
            return
        }
        val answer = Cluster.callCenter { stub ->
            stub.ticTacToeMatchCancel(
                CenterTicTacToeMatchCancelAsk.newBuilder().setPlayerId(state.playerId).build(),
            )
        }
        if (answer != null && answer.removed) {
            state.matchingTicTacToe = false
        }
        val code = answer?.code ?: ErrorCode.ErrServiceUnavailable
        playerService.sendToPlayer(playerActor, TicTacToeMatchCancelResp.newBuilder().setCode(code).build())
    }

    /*
     功能：处理玩家落子请求并经 gRPC 转发至所在 Room 节点。
     */
    suspend fun handleMove(playerActor: PlayerActor, request: TicTacToeMoveReq) {
        val state = playerActor.state
        if (!state.isInRoom()) {
            playerService.sendToPlayer(
                playerActor,
                TicTacToeMoveResp.newBuilder().setCode(ErrorCode.TicTacToeNotInRoom).build(),
            )
            return
        }
        val answer = Cluster.callTicTacToeRoom(NodeId(state.activeRoomNodeId)) { stub ->
            stub.move(
                RoomTicTacToeMoveAsk.newBuilder()
                    .setRoomId(state.activeRoomId)
                    .setPlayerId(state.playerId)
                    .setIndex(request.index)
                    .build(),
            )
        }
        val code = answer?.code ?: ErrorCode.ErrServiceUnavailable
        playerService.sendToPlayer(playerActor, TicTacToeMoveResp.newBuilder().setCode(code).build())
    }

    /*
     功能：处理玩家主动认输请求并转发至所在 Room 节点。
     */
    suspend fun handleResign(playerActor: PlayerActor, request: TicTacToeResignReq) {
        val state = playerActor.state
        if (!state.isInRoom()) {
            playerService.sendToPlayer(
                playerActor,
                TicTacToeResignResp.newBuilder().setCode(ErrorCode.TicTacToeNotInRoom).build(),
            )
            return
        }
        val answer = Cluster.callTicTacToeRoom(NodeId(state.activeRoomNodeId)) { stub ->
            stub.resign(
                RoomTicTacToeResignAsk.newBuilder()
                    .setRoomId(state.activeRoomId)
                    .setPlayerId(state.playerId)
                    .build(),
            )
        }
        val code = answer?.code ?: ErrorCode.ErrServiceUnavailable
        playerService.sendToPlayer(playerActor, TicTacToeResignResp.newBuilder().setCode(code).build())
    }

    /*
     功能：处理玩家发起求和请求并转发至所在 Room 节点。
     */
    suspend fun handleDrawOffer(playerActor: PlayerActor, request: TicTacToeDrawOfferReq) {
        val state = playerActor.state
        if (!state.isInRoom()) {
            playerService.sendToPlayer(
                playerActor,
                TicTacToeDrawOfferResp.newBuilder().setCode(ErrorCode.TicTacToeNotInRoom).build(),
            )
            return
        }
        val answer = Cluster.callTicTacToeRoom(NodeId(state.activeRoomNodeId)) { stub ->
            stub.offerDraw(
                RoomTicTacToeDrawOfferAsk.newBuilder()
                    .setRoomId(state.activeRoomId)
                    .setPlayerId(state.playerId)
                    .build(),
            )
        }
        val code = answer?.code ?: ErrorCode.ErrServiceUnavailable
        playerService.sendToPlayer(playerActor, TicTacToeDrawOfferResp.newBuilder().setCode(code).build())
    }

    /*
     功能：处理玩家回应求和请求并转发至所在 Room 节点。
     */
    suspend fun handleDrawRespond(playerActor: PlayerActor, request: TicTacToeDrawRespondReq) {
        val state = playerActor.state
        if (!state.isInRoom()) {
            playerService.sendToPlayer(
                playerActor,
                TicTacToeDrawRespondResp.newBuilder().setCode(ErrorCode.TicTacToeNotInRoom).build(),
            )
            return
        }
        val answer = Cluster.callTicTacToeRoom(NodeId(state.activeRoomNodeId)) { stub ->
            stub.respondDraw(
                RoomTicTacToeDrawRespondAsk.newBuilder()
                    .setRoomId(state.activeRoomId)
                    .setPlayerId(state.playerId)
                    .setAccept(request.accept)
                    .build(),
            )
        }
        val code = answer?.code ?: ErrorCode.ErrServiceUnavailable
        playerService.sendToPlayer(playerActor, TicTacToeDrawRespondResp.newBuilder().setCode(code).build())
    }

    /*
     功能：查询玩家最近的井字棋历史对局记录并返回。
     */
    suspend fun handleRecordList(playerActor: PlayerActor, request: TicTacToeRecordListReq) {
        val state = playerActor.state
        val dbRecords = ticTacToeRecordService.listPlayerRecords(state.playerId)
        val respBuilder = TicTacToeRecordListResp.newBuilder().setCode(ErrorCode.ErrOk)
        for (record in dbRecords) {
            respBuilder.addRecords(
                TicTacToeRecordBrief.newBuilder()
                    .setRecordId(record._id)
                    .setXPlayerId(record.xPlayerId)
                    .setXNickname(record.xNickname)
                    .setOPlayerId(record.oPlayerId)
                    .setONickname(record.oNickname)
                    .setWinnerPlayerId(record.winnerPlayerId)
                    .setWinnerPiece(TicTacToePiece.forNumber(record.winnerPiece) ?: TicTacToePiece.PieceNone)
                    .setReason(TicTacToeGameOverReason.forNumber(record.reason) ?: TicTacToeGameOverReason.ReasonUnknown)
                    .setTotalMoves(record.totalMoves)
                    .setStartedAtMillis(record.startedAt.toEpochMilliseconds())
                    .setEndedAtMillis(record.endedAt.toEpochMilliseconds())
                    .build(),
            )
        }
        playerService.sendToPlayer(playerActor, respBuilder.build())
    }

    /*
     功能：在 PlayerActor 邮箱内处理 Center 下发的匹配成功通知，绑定房间并推送给客户端。
     */
    fun handleMatchSuccessNotify(
        playerActor: PlayerActor,
        ask: GameTicTacToeMatchSuccessAsk,
    ): GameTicTacToeMatchSuccessAnswer {
        if (!playerActor.hasState()) {
            return GameTicTacToeMatchSuccessAnswer.newBuilder().setOk(false).build()
        }
        val state = playerActor.state
        state.matchingTicTacToe = false
        state.activeRoomId = ask.roomId
        state.activeRoomNodeId = ask.roomNodeId

        playerService.sendToPlayer(
            playerActor,
            TicTacToeMatchSuccessPush.newBuilder()
                .setRoomId(ask.roomId)
                .setOpponentId(ask.opponentId)
                .setOpponentName(ask.opponentName)
                .setMyPiece(ask.myPiece)
                .build(),
        )
        return GameTicTacToeMatchSuccessAnswer.newBuilder().setOk(true).build()
    }

    /*
     功能：在 PlayerActor 邮箱内处理 Room 回调的终局结算，更新胜负平战绩、解绑房间并推送最新 PlayerInfoPush。
     */
    fun handleSettleNotify(
        playerActor: PlayerActor,
        ask: GameTicTacToeSettleAsk,
    ): GameTicTacToeSettleAnswer {
        if (!playerActor.hasState()) {
            return GameTicTacToeSettleAnswer.newBuilder().setOk(false).build()
        }
        val state = playerActor.state
        if (state.activeRoomId == ask.roomId) {
            state.clearActiveRoom()
        }
        val updatedStats = applyOutcome(state.dbPlayer.ticTacToeStats, ask.outcome)
        state.dbPlayer = state.dbPlayer.copy(ticTacToeStats = updatedStats)
        playerService.pushPlayerInfo(playerActor)
        return GameTicTacToeSettleAnswer.newBuilder().setOk(true).build()
    }

    /*
     功能：离线玩家终局结算兜底落库，直接更新 MongoDB 中的井字棋胜负平统计。
     */
    suspend fun settleOfflinePlayer(ask: GameTicTacToeSettleAsk): GameTicTacToeSettleAnswer {
        val existing = Db.dbPlayer.findOne(ask.playerId)
            ?: return GameTicTacToeSettleAnswer.newBuilder().setOk(false).build()
        val updated = existing.copy(ticTacToeStats = applyOutcome(existing.ticTacToeStats, ask.outcome))
        Db.dbPlayer.replace(updated)
        return GameTicTacToeSettleAnswer.newBuilder().setOk(true).build()
    }

    private fun applyOutcome(stats: TicTacToePlayerStats, outcome: Int): TicTacToePlayerStats {
        return when (outcome) {
            1 -> stats.copy(wins = stats.wins + 1)
            2 -> stats.copy(losses = stats.losses + 1)
            3 -> stats.copy(draws = stats.draws + 1)
            else -> stats
        }
    }
}
