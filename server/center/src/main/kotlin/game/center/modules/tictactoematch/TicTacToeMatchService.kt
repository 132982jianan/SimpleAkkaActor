package game.center.modules.tictactoematch

import game.center.modules.tictactoematch.actor.TicTacToeMatchActor
import game.center.modules.tictactoematch.actor.TicTacToeMatchActorId
import game.center.modules.tictactoematch.manager.TicTacToeMatchManager
import game.common.actor.ActorManagerService
import game.common.service.IService
import game.common.service.SingletonFactory
import game.proto.ErrorCode
import game.rpc.proto.CenterTicTacToeMatchCancelAnswer
import game.rpc.proto.CenterTicTacToeMatchCancelAsk
import game.rpc.proto.CenterTicTacToeMatchStartAnswer
import game.rpc.proto.CenterTicTacToeMatchStartAsk

/*
 功能：Center 井字棋匹配领域唯一对外服务入口。
 */
class TicTacToeMatchService : IService {
    private val actorManagerService: ActorManagerService
        get() = SingletonFactory.getInst(ActorManagerService::class.java)

    private val ticTacToeMatchManager: TicTacToeMatchManager
        get() = SingletonFactory.getInst(TicTacToeMatchManager::class.java)

    /*
     功能：向 TicTacToeMatchActor 投递开始匹配调用。
     */
    suspend fun callMatchStart(ask: CenterTicTacToeMatchStartAsk): CenterTicTacToeMatchStartAnswer {
        return actorManagerService.callProto(TicTacToeMatchActorId, ask)
            ?: CenterTicTacToeMatchStartAnswer.newBuilder().setCode(ErrorCode.ErrServiceUnavailable).build()
    }

    /*
     功能：向 TicTacToeMatchActor 投递取消匹配调用。
     */
    suspend fun callMatchCancel(ask: CenterTicTacToeMatchCancelAsk): CenterTicTacToeMatchCancelAnswer {
        return actorManagerService.callProto(TicTacToeMatchActorId, ask)
            ?: CenterTicTacToeMatchCancelAnswer.newBuilder().setCode(ErrorCode.TicTacToeNotMatching).setRemoved(false).build()
    }

    /*
     功能：邮箱内处理开始匹配。
     */
    suspend fun handleMatchStart(
        ticTacToeMatchActor: TicTacToeMatchActor,
        ask: CenterTicTacToeMatchStartAsk,
    ): CenterTicTacToeMatchStartAnswer {
        return ticTacToeMatchManager.handleMatchStart(ticTacToeMatchActor, ask)
    }

    /*
     功能：邮箱内处理取消匹配。
     */
    fun handleMatchCancel(
        ticTacToeMatchActor: TicTacToeMatchActor,
        ask: CenterTicTacToeMatchCancelAsk,
    ): CenterTicTacToeMatchCancelAnswer {
        return ticTacToeMatchManager.handleMatchCancel(ticTacToeMatchActor, ask)
    }
}
