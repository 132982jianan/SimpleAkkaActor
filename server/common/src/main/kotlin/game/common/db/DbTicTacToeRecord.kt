package game.common.db

import game.common.mongo.DbDocument
import kotlin.time.Instant
import kotlinx.serialization.Contextual
import kotlinx.serialization.Serializable

/*
 功能：井字棋终局战绩归档文档（集合名：TicTacToeRecord），供玩家在大厅查询历史对局。
 */
@Serializable
data class DbTicTacToeRecord(
    override val _id: Long,
    val roomId: Long,
    val playerIds: List<Long>,
    val xPlayerId: Long,
    val xNickname: String,
    val oPlayerId: Long,
    val oNickname: String,
    val winnerPlayerId: Long,
    val winnerPiece: Int,
    val reason: Int,
    val totalMoves: Int,
    @Contextual val startedAt: Instant,
    @Contextual val endedAt: Instant,
) : DbDocument<Long>
