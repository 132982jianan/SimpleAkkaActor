package game.center.modules.tictactoematch.model

/*
 功能：井字棋匹配等待队列中的玩家信息条目。
 */
data class MatchQueueEntry(
    val playerId: Long,
    val nickname: String,
    val gameNodeId: Int,
)
