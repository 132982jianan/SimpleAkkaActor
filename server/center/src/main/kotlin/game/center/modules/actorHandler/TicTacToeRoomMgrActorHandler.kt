package game.center.modules.actorHandler

import game.center.modules.tictactoeroommgr.TicTacToeRoomMgrService
import game.center.modules.tictactoeroommgr.actor.TicTacToeRoomMgrActorId
import game.center.modules.tictactoeroommgr.actor.TicTacToeRoomMgrActorState
import game.common.actor.ActorManagerService
import game.common.service.IActorHandler
import game.common.service.SingletonFactory
import game.rpc.proto.CenterQueryTicTacToeRoomAnswer
import game.rpc.proto.CenterQueryTicTacToeRoomAsk
import game.rpc.proto.CenterRegisterTicTacToeRoomAnswer
import game.rpc.proto.CenterRegisterTicTacToeRoomAsk
import game.rpc.proto.CenterRemoveTicTacToeRoomAnswer
import game.rpc.proto.CenterRemoveTicTacToeRoomAsk

/*
 功能：TicTacToeRoomMgrActor 的 Akka 邮箱 Protobuf 消息注册入口。
 */
class TicTacToeRoomMgrActorHandler : IActorHandler {
    private val actorManagerService: ActorManagerService
        get() = SingletonFactory.getInst(ActorManagerService::class.java)

    private val ticTacToeRoomMgrService: TicTacToeRoomMgrService
        get() = SingletonFactory.getInst(TicTacToeRoomMgrService::class.java)

    /*
     功能：向 ActorManagerService 注册井字棋房间路由 Actor 的全部 Protobuf 处理器。
     */
    override fun registerHandlers() {
        actorManagerService.serve<TicTacToeRoomMgrActorId, TicTacToeRoomMgrActorState> {
            // ****************** 非玩家请求 ******************

            // 功能：（Center.TicTacToeMatchActor -> Center.TicTacToeRoomMgrActor）登记新开局井字棋房间路由
            protoRequestSpawn<CenterRegisterTicTacToeRoomAsk, CenterRegisterTicTacToeRoomAnswer> { actor ->
                ticTacToeRoomMgrService.handleRoomMgrRegister(actor, this)
            }

            // 功能：（Game.PlayerActor / Center.TicTacToeMatchActor -> Center.TicTacToeRoomMgrActor）查询玩家未结束井字棋房间
            protoRequestSpawn<CenterQueryTicTacToeRoomAsk, CenterQueryTicTacToeRoomAnswer> { actor ->
                ticTacToeRoomMgrService.handleRoomMgrQuery(actor, this)
            }

            // 功能：（Room.TicTacToeRoomActor -> Center.TicTacToeRoomMgrActor）清理终局房间路由
            protoRequestSpawn<CenterRemoveTicTacToeRoomAsk, CenterRemoveTicTacToeRoomAnswer> { actor ->
                ticTacToeRoomMgrService.handleRoomMgrRemove(actor, this)
            }
        }
    }
}
