package game.room.modules.tictactoe.actor

import game.common.actor.ActorStateBase
import game.room.modules.tictactoe.model.TicTacToeBoard

/*
 功能：井字棋房间 Akka Actor 独占状态，保存当前对局权威棋盘对象。
 */
class TicTacToeRoomActorState(
    val board: TicTacToeBoard,
) : ActorStateBase<TicTacToeRoomActorId>
