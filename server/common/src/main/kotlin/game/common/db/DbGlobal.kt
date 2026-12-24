package game.common.db

import game.common.mongo.DbDocument
import kotlin.time.Instant
import kotlinx.serialization.Contextual
import kotlinx.serialization.Serializable

/*
 功能：全局序号与开服时间持久化文档（集合名：Global）。
 */
@Serializable
data class DbGlobal(
    override val _id: Int,
    val code: Int,
    val seq: Map<SeqType, Long> = emptyMap(),
    @Contextual val firstOpenAt: Instant? = null,
) : DbDocument<Int> {
    companion object {
        const val ID = 1
    }

    enum class SeqType {
        Player,
        TicTacToeRoom,
        TicTacToeRecord,
    }
}
