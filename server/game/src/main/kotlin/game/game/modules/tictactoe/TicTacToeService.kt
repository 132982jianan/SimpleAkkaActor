package game.game.modules.tictactoe

import game.common.actor.ActorManagerService
import game.common.service.IService
import game.common.service.SingletonFactory
import game.game.modules.player.actor.PlayerActor
import game.game.modules.player.actor.PlayerActorId
import game.game.modules.player.model.Player
import game.game.modules.tictactoe.manager.TicTacToeManager
import game.proto.TicTacToeDrawOfferReq
import game.proto.TicTacToeDrawRespondReq
import game.proto.TicTacToeMatchCancelReq
import game.proto.TicTacToeMatchStartReq
import game.proto.TicTacToeMoveReq
import game.proto.TicTacToeRecordListReq
import game.proto.TicTacToeResignReq
import game.rpc.proto.GameTicTacToeMatchSuccessAnswer
import game.rpc.proto.GameTicTacToeMatchSuccessAsk
import game.rpc.proto.GameTicTacToeSettleAnswer
import game.rpc.proto.GameTicTacToeSettleAsk

/*
 功能：Game 侧井字棋领域唯一对外服务入口。
 */
class TicTacToeService : IService {
    private val actorManagerService: ActorManagerService
        get() = SingletonFactory.getInst(ActorManagerService::class.java)

    private val ticTacToeManager: TicTacToeManager
        get() = SingletonFactory.getInst(TicTacToeManager::class.java)

    /*
     功能：处理客户端开始匹配请求。
     */
    suspend fun handleMatchStart(player: Player, request: TicTacToeMatchStartReq) {
        ticTacToeManager.handleMatchStart(player, request)
    }

    /*
     功能：处理客户端取消匹配请求。
     */
    suspend fun handleMatchCancel(player: Player, request: TicTacToeMatchCancelReq) {
        ticTacToeManager.handleMatchCancel(player, request)
    }

    /*
     功能：处理客户端落子请求。
     */
    suspend fun handleMove(player: Player, request: TicTacToeMoveReq) {
        ticTacToeManager.handleMove(player, request)
    }

    /*
     功能：处理客户端认输请求。
     */
    suspend fun handleResign(player: Player, request: TicTacToeResignReq) {
        ticTacToeManager.handleResign(player, request)
    }

    /*
     功能：处理客户端发起求和请求。
     */
    suspend fun handleDrawOffer(player: Player, request: TicTacToeDrawOfferReq) {
        ticTacToeManager.handleDrawOffer(player, request)
    }

    /*
     功能：处理客户端回应求和请求。
     */
    suspend fun handleDrawRespond(player: Player, request: TicTacToeDrawRespondReq) {
        ticTacToeManager.handleDrawRespond(player, request)
    }

    /*
     功能：处理客户端查询井字棋历史战绩列表请求。
     */
    suspend fun handleRecordList(player: Player, request: TicTacToeRecordListReq) {
        ticTacToeManager.handleRecordList(player, request)
    }

    /*
     功能：向目标 PlayerActor 转发匹配成功通知。
     */
    suspend fun callNotifyMatchSuccess(ask: GameTicTacToeMatchSuccessAsk): GameTicTacToeMatchSuccessAnswer {
        return actorManagerService.callProto(PlayerActorId(ask.playerId), ask)
            ?: GameTicTacToeMatchSuccessAnswer.newBuilder().setOk(false).build()
    }

    /*
     功能：向目标 PlayerActor 转发终局结算通知；若玩家已离线则兜底直接更新 MongoDB 主档。
     */
    suspend fun callNotifySettle(ask: GameTicTacToeSettleAsk): GameTicTacToeSettleAnswer {
        val onlineResult = actorManagerService.callProto<PlayerActorId, GameTicTacToeSettleAsk, GameTicTacToeSettleAnswer>(
            PlayerActorId(ask.playerId),
            ask,
        )
        if (onlineResult != null && onlineResult.ok) {
            return onlineResult
        }
        return ticTacToeManager.settleOfflinePlayer(ask)
    }

    /*
     功能：邮箱内处理匹配成功通知。
     */
    fun handleMatchSuccessNotify(
        actor: PlayerActor,
        ask: GameTicTacToeMatchSuccessAsk,
    ): GameTicTacToeMatchSuccessAnswer {
        return ticTacToeManager.handleMatchSuccessNotify(actor, ask)
    }

    /*
     功能：邮箱内处理终局结算通知。
     */
    fun handleSettleNotify(
        actor: PlayerActor,
        ask: GameTicTacToeSettleAsk,
    ): GameTicTacToeSettleAnswer {
        return ticTacToeManager.handleSettleNotify(actor, ask)
    }
}
