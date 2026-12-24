package game.center.modules.tictactoeroommgr.actor

import game.common.actor.ActorIdBase

/*
 功能：井字棋房间路由管理 Akka Actor 单例标识。
 */
data object TicTacToeRoomMgrActorId : ActorIdBase {
    override fun toString(): String {
        return "TicTacToeRoomMgrActor"
    }
}
