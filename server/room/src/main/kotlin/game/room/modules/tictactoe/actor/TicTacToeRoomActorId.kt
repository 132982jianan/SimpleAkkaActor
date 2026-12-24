package game.room.modules.tictactoe.actor

import game.common.actor.ActorIdBase

/*
 功能：井字棋房间 Akka Actor 唯一标识。
 */
data class TicTacToeRoomActorId(
    val roomId: Long,
) : ActorIdBase {
    override fun toString(): String {
        return "TicTacToeRoomActor($roomId)"
    }
}
