package game.center.modules.online.manager

import game.center.modules.online.actor.OnlineActor
import game.center.modules.online.actor.OnlineActorState
import game.center.modules.online.model.CenterOnlineSession
import game.center.modules.tictactoematch.TicTacToeMatchService
import game.common.service.IService
import game.common.service.SingletonFactory
import game.rpc.proto.CenterPlayerOfflineAnswer
import game.rpc.proto.CenterPlayerOfflineAsk
import game.rpc.proto.CenterPlayerOnlineAnswer
import game.rpc.proto.CenterPlayerOnlineAsk
import game.rpc.proto.CenterTicTacToeMatchCancelAsk

/*
 功能：Center 在线玩家路由管理器，维护全局在线会话并在下线时兜底移出井字棋匹配队列。
 */
class OnlineManager : IService {
    private val ticTacToeMatchService: TicTacToeMatchService
        get() = SingletonFactory.getInst(TicTacToeMatchService::class.java)

    private fun ensureState(actor: OnlineActor): OnlineActorState {
        if (!actor.hasState()) {
            actor.state = OnlineActorState()
        }
        return actor.state
    }

    /*
     功能：登记或刷新玩家在 Center 的在线会话路由。
     */
    fun handlePlayerOnline(
        actor: OnlineActor,
        ask: CenterPlayerOnlineAsk,
    ): CenterPlayerOnlineAnswer {
        val state = ensureState(actor)
        state.playerId2CenterOnlineSessionMap[ask.playerId] = CenterOnlineSession(
            playerId = ask.playerId,
            nickname = ask.nickname,
            gameNodeId = ask.gameNodeId,
            sectorId = ask.sectorId,
        )
        return CenterPlayerOnlineAnswer.newBuilder().setOk(true).build()
    }

    /*
     功能：处理玩家下线注销，仅当来源 Game 节点一致时清理在线映射并兜底移出匹配队列。
     */
    suspend fun handlePlayerOffline(
        actor: OnlineActor,
        ask: CenterPlayerOfflineAsk,
    ): CenterPlayerOfflineAnswer {
        val state = ensureState(actor)
        val existing = state.playerId2CenterOnlineSessionMap[ask.playerId]
        if (existing != null && existing.gameNodeId == ask.gameNodeId) {
            state.playerId2CenterOnlineSessionMap.remove(ask.playerId)
        }
        ticTacToeMatchService.callMatchCancel(
            CenterTicTacToeMatchCancelAsk.newBuilder().setPlayerId(ask.playerId).build(),
        )
        return CenterPlayerOfflineAnswer.newBuilder().setOk(true).build()
    }
}
