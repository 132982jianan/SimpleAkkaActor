package game.center.modules.tictactoematch.actor

import game.common.actor.ActorIdBase

/*
 功能：井字棋全局 FIFO 匹配 Akka Actor 单例标识。
 */
data object TicTacToeMatchActorId : ActorIdBase {
    override fun toString(): String {
        return "TicTacToeMatchActor"
    }
}
