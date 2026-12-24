package game.room.modules.tictactoe.actor

import game.common.actor.Actor

/*
 功能：井字棋房间 Akka Actor 类型别名。
 */
typealias TicTacToeRoomActor = Actor<TicTacToeRoomActorId, TicTacToeRoomActorState>
