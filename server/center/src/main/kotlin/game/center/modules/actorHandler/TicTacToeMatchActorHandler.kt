package game.center.modules.actorHandler

import game.center.modules.tictactoematch.TicTacToeMatchService
import game.center.modules.tictactoematch.actor.TicTacToeMatchActorId
import game.center.modules.tictactoematch.actor.TicTacToeMatchActorState
import game.common.actor.ActorManagerService
import game.common.service.IActorHandler
import game.common.service.SingletonFactory
import game.rpc.proto.CenterTicTacToeMatchCancelAnswer
import game.rpc.proto.CenterTicTacToeMatchCancelAsk
import game.rpc.proto.CenterTicTacToeMatchStartAnswer
import game.rpc.proto.CenterTicTacToeMatchStartAsk

/*
 功能：TicTacToeMatchActor 的 Akka 邮箱 Protobuf 消息注册入口。
 */
class TicTacToeMatchActorHandler : IActorHandler {
    private val actorManagerService: ActorManagerService
        get() = SingletonFactory.getInst(ActorManagerService::class.java)

    private val ticTacToeMatchService: TicTacToeMatchService
        get() = SingletonFactory.getInst(TicTacToeMatchService::class.java)

    /*
     功能：向 ActorManagerService 注册井字棋匹配 Actor 的全部 Protobuf 处理器。
     */
    override fun registerHandlers() {
        actorManagerService.serve<TicTacToeMatchActorId, TicTacToeMatchActorState> {
            // ****************** 非玩家请求 ******************

            // 功能：（Game.PlayerActor -> Center.TicTacToeMatchActor）加入井字棋全局 FIFO 匹配队列
            protoRequestSpawn<CenterTicTacToeMatchStartAsk, CenterTicTacToeMatchStartAnswer> { actor ->
                ticTacToeMatchService.handleMatchStart(actor, this)
            }

            // 功能：（Game.PlayerActor / Center.OnlineActor -> Center.TicTacToeMatchActor）取消井字棋匹配
            protoRequestSpawn<CenterTicTacToeMatchCancelAsk, CenterTicTacToeMatchCancelAnswer> { actor ->
                ticTacToeMatchService.handleMatchCancel(actor, this)
            }
        }
    }
}
