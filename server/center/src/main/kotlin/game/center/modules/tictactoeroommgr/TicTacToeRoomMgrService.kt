package game.center.modules.tictactoeroommgr

import game.center.modules.tictactoeroommgr.actor.TicTacToeRoomMgrActor
import game.center.modules.tictactoeroommgr.actor.TicTacToeRoomMgrActorId
import game.center.modules.tictactoeroommgr.manager.TicTacToeRoomMgrManager
import game.common.actor.ActorManagerService
import game.common.service.IService
import game.common.service.SingletonFactory
import game.rpc.proto.CenterQueryTicTacToeRoomAnswer
import game.rpc.proto.CenterQueryTicTacToeRoomAsk
import game.rpc.proto.CenterRegisterTicTacToeRoomAnswer
import game.rpc.proto.CenterRegisterTicTacToeRoomAsk
import game.rpc.proto.CenterRemoveTicTacToeRoomAnswer
import game.rpc.proto.CenterRemoveTicTacToeRoomAsk

/*
 功能：Center 井字棋房间路由领域唯一对外服务入口。
 */
class TicTacToeRoomMgrService : IService {
    private val actorManagerService: ActorManagerService
        get() = SingletonFactory.getInst(ActorManagerService::class.java)

    private val ticTacToeRoomMgrManager: TicTacToeRoomMgrManager
        get() = SingletonFactory.getInst(TicTacToeRoomMgrManager::class.java)

    /*
     功能：登记新创建的井字棋房间路由。
     */
    suspend fun callRegisterRoom(ask: CenterRegisterTicTacToeRoomAsk): CenterRegisterTicTacToeRoomAnswer {
        return actorManagerService.callProto(TicTacToeRoomMgrActorId, ask)
            ?: CenterRegisterTicTacToeRoomAnswer.newBuilder().setOk(false).build()
    }

    /*
     功能：查询指定玩家当前是否处于未结束的井字棋房间中。
     */
    suspend fun callQueryRoom(ask: CenterQueryTicTacToeRoomAsk): CenterQueryTicTacToeRoomAnswer {
        return actorManagerService.callProto(TicTacToeRoomMgrActorId, ask)
            ?: CenterQueryTicTacToeRoomAnswer.newBuilder().setInRoom(false).build()
    }

    /*
     功能：清理已结束的井字棋房间路由。
     */
    suspend fun callRemoveRoom(ask: CenterRemoveTicTacToeRoomAsk): CenterRemoveTicTacToeRoomAnswer {
        return actorManagerService.callProto(TicTacToeRoomMgrActorId, ask)
            ?: CenterRemoveTicTacToeRoomAnswer.newBuilder().setOk(false).build()
    }

    /*
     功能：邮箱内处理登记井字棋房间路由。
     */
    fun handleRoomMgrRegister(
        ticTacToeRoomMgrActor: TicTacToeRoomMgrActor,
        ask: CenterRegisterTicTacToeRoomAsk,
    ): CenterRegisterTicTacToeRoomAnswer {
        return ticTacToeRoomMgrManager.handleRoomMgrRegister(ticTacToeRoomMgrActor, ask)
    }

    /*
     功能：邮箱内处理查询玩家井字棋房间路由。
     */
    fun handleRoomMgrQuery(
        ticTacToeRoomMgrActor: TicTacToeRoomMgrActor,
        ask: CenterQueryTicTacToeRoomAsk,
    ): CenterQueryTicTacToeRoomAnswer {
        return ticTacToeRoomMgrManager.handleRoomMgrQuery(ticTacToeRoomMgrActor, ask)
    }

    /*
     功能：邮箱内处理清理井字棋房间路由。
     */
    fun handleRoomMgrRemove(
        ticTacToeRoomMgrActor: TicTacToeRoomMgrActor,
        ask: CenterRemoveTicTacToeRoomAsk,
    ): CenterRemoveTicTacToeRoomAnswer {
        return ticTacToeRoomMgrManager.handleRoomMgrRemove(ticTacToeRoomMgrActor, ask)
    }
}
