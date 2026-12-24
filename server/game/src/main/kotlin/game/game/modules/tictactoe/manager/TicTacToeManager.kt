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
import game.game.modules.player.model.Player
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
    suspend fun handleMatchStart(player: Player, request: TicTacToeMatchStartReq) {
        if (player.isInRoom()) {
            playerService.sendToPlayer(
                player,
                TicTacToeMatchStartResp.newBuilder().setCode(ErrorCode.TicTacToeAlreadyInRoom).build(),
            )
            return
        }
        if (player.matchingTicTacToe) {
            playerService.sendToPlayer(
                player,
                TicTacToeMatchStartResp.newBuilder().setCode(ErrorCode.TicTacToeAlreadyMatching).build(),
            )
            return
        }

        player.matchingTicTacToe = true
        val answer = Cluster.callCenter { stub ->
            stub.ticTacToeMatchStart(
                CenterTicTacToeMatchStartAsk.newBuilder()
                    .setPlayerId(player.playerId)
                    .setNickname(player.dbPlayer.nickname)
                    .setGameNodeId(NodeContext.selfNodeIdValue)
                    .build(),
            )
        }
        val code = answer?.code ?: ErrorCode.ErrServiceUnavailable
        if (code != ErrorCode.ErrOk) {
            player.matchingTicTacToe = false
        }
        playerService.sendToPlayer(player, TicTacToeMatchStartResp.newBuilder().setCode(code).build())
    }

    /*
     功能：处理玩家取消井字棋匹配请求。
     */
    suspend fun handleMatchCancel(player: Player, request: TicTacToeMatchCancelReq) {
        if (!player.matchingTicTacToe) {
            playerService.sendToPlayer(
                player,
                TicTacToeMatchCancelResp.newBuilder().setCode(ErrorCode.TicTacToeNotMatching).build(),
            )
            return
        }
        val answer = Cluster.callCenter { stub ->
            stub.ticTacToeMatchCancel(
                CenterTicTacToeMatchCancelAsk.newBuilder().setPlayerId(player.playerId).build(),
            )
        }
        if (answer != null && answer.removed) {
            player.matchingTicTacToe = false
        }
        val code = answer?.code ?: ErrorCode.ErrServiceUnavailable
        playerService.sendToPlayer(player, TicTacToeMatchCancelResp.newBuilder().setCode(code).build())
    }

    /*
     功能：处理玩家落子请求并经 gRPC 转发至所在 Room 节点。
     */
    suspend fun handleMove(player: Player, request: TicTacToeMoveReq) {
        if (!player.isInRoom()) {
            playerService.sendToPlayer(
                player,
                TicTacToeMoveResp.newBuilder().setCode(ErrorCode.TicTacToeNotInRoom).build(),
            )
            return
        }
        val answer = Cluster.callTicTacToeRoom(NodeId(player.activeRoomNodeId)) { stub ->
            stub.move(
                RoomTicTacToeMoveAsk.newBuilder()
                    .setRoomId(player.activeRoomId)
                    .setPlayerId(player.playerId)
                    .setIndex(request.index)
                    .build(),
            )
        }
        val code = answer?.code ?: ErrorCode.ErrServiceUnavailable
        playerService.sendToPlayer(player, TicTacToeMoveResp.newBuilder().setCode(code).build())
    }

    /*
     功能：处理玩家主动认输请求并转发至所在 Room 节点。
     */
    suspend fun handleResign(player: Player, request: TicTacToeResignReq) {
        if (!player.isInRoom()) {
            playerService.sendToPlayer(
                player,
                TicTacToeResignResp.newBuilder().setCode(ErrorCode.TicTacToeNotInRoom).build(),
            )
            return
        }
        val answer = Cluster.callTicTacToeRoom(NodeId(player.activeRoomNodeId)) { stub ->
            stub.resign(
                RoomTicTacToeResignAsk.newBuilder()
                    .setRoomId(player.activeRoomId)
                    .setPlayerId(player.playerId)
                    .build(),
            )
        }
        val code = answer?.code ?: ErrorCode.ErrServiceUnavailable
        playerService.sendToPlayer(player, TicTacToeResignResp.newBuilder().setCode(code).build())
    }

    /*
     功能：处理玩家发起求和请求并转发至所在 Room 节点。
     */
    suspend fun handleDrawOffer(player: Player, request: TicTacToeDrawOfferReq) {
        if (!player.isInRoom()) {
            playerService.sendToPlayer(
                player,
                TicTacToeDrawOfferResp.newBuilder().setCode(ErrorCode.TicTacToeNotInRoom).build(),
            )
            return
        }
        val answer = Cluster.callTicTacToeRoom(NodeId(player.activeRoomNodeId)) { stub ->
            stub.offerDraw(
                RoomTicTacToeDrawOfferAsk.newBuilder()
                    .setRoomId(player.activeRoomId)
                    .setPlayerId(player.playerId)
                    .build(),
            )
        }
        val code = answer?.code ?: ErrorCode.ErrServiceUnavailable
        playerService.sendToPlayer(player, TicTacToeDrawOfferResp.newBuilder().setCode(code).build())
    }

    /*
     功能：处理玩家回应求和请求并转发至所在 Room 节点。
     */
    suspend fun handleDrawRespond(player: Player, request: TicTacToeDrawRespondReq) {
        if (!player.isInRoom()) {
            playerService.sendToPlayer(
                player,
                TicTacToeDrawRespondResp.newBuilder().setCode(ErrorCode.TicTacToeNotInRoom).build(),
            )
            return
        }
        val answer = Cluster.callTicTacToeRoom(NodeId(player.activeRoomNodeId)) { stub ->
            stub.respondDraw(
                RoomTicTacToeDrawRespondAsk.newBuilder()
                    .setRoomId(player.activeRoomId)
                    .setPlayerId(player.playerId)
                    .setAccept(request.accept)
                    .build(),
            )
        }
        val code = answer?.code ?: ErrorCode.ErrServiceUnavailable
        playerService.sendToPlayer(player, TicTacToeDrawRespondResp.newBuilder().setCode(code).build())
    }

    /*
     功能：查询玩家最近的井字棋历史对局记录并返回。
     */
    suspend fun handleRecordList(player: Player, request: TicTacToeRecordListReq) {
        val dbRecords = ticTacToeRecordService.listPlayerRecords(player.playerId)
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
        playerService.sendToPlayer(player, respBuilder.build())
    }

    /*
     功能：在 PlayerActor 邮箱内处理 Center 下发的匹配成功通知，绑定房间并推送给客户端。
     */
    fun handleMatchSuccessNotify(
        actor: PlayerActor,
        ask: GameTicTacToeMatchSuccessAsk,
    ): GameTicTacToeMatchSuccessAnswer {
        if (!actor.hasState()) {
            return GameTicTacToeMatchSuccessAnswer.newBuilder().setOk(false).build()
        }
        val player = actor.state.player
        player.matchingTicTacToe = false
        player.activeRoomId = ask.roomId
        player.activeRoomNodeId = ask.roomNodeId

        playerService.sendToPlayer(
            player,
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
        actor: PlayerActor,
        ask: GameTicTacToeSettleAsk,
    ): GameTicTacToeSettleAnswer {
        if (!actor.hasState()) {
            return GameTicTacToeSettleAnswer.newBuilder().setOk(false).build()
        }
        val player = actor.state.player
        if (player.activeRoomId == ask.roomId) {
            player.clearActiveRoom()
        }
        val updatedStats = applyOutcome(player.dbPlayer.ticTacToeStats, ask.outcome)
        player.dbPlayer = player.dbPlayer.copy(ticTacToeStats = updatedStats)
        playerService.pushPlayerInfo(player)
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
