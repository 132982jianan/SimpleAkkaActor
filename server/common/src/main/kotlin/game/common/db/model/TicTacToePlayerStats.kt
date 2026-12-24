package game.common.db.model

import kotlinx.serialization.Serializable

/*
 功能：玩家井字棋胜负平战绩内嵌模型。
 */
@Serializable
data class TicTacToePlayerStats(
    val wins: Int = 0,
    val losses: Int = 0,
    val draws: Int = 0,
)
