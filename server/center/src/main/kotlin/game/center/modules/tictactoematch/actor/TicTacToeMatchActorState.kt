package game.center.modules.tictactoematch.actor

import game.center.modules.tictactoematch.model.MatchQueueEntry
import game.common.actor.ActorStateBase

/*
 功能：井字棋匹配 Akka Actor 独占内存状态，维护全局 FIFO 等待队列。
 */
class TicTacToeMatchActorState : ActorStateBase<TicTacToeMatchActorId> {
    val playerId2QueueEntryMap: LinkedHashMap<Long, MatchQueueEntry> = LinkedHashMap()
}
