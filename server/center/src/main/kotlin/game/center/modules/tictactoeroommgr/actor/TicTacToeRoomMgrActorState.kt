package game.center.modules.tictactoeroommgr.actor

import game.center.modules.tictactoeroommgr.model.RoomRouteEntry
import game.common.actor.ActorStateBase

/*
 功能：井字棋房间路由管理 Akka Actor 独占内存状态。
 */
class TicTacToeRoomMgrActorState : ActorStateBase<TicTacToeRoomMgrActorId> {
    val playerId2RoomRouteMap: MutableMap<Long, RoomRouteEntry> = HashMap()
}
