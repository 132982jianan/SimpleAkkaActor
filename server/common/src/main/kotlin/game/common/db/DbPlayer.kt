package game.common.db

import game.common.db.model.TicTacToePlayerStats
import game.common.mongo.DbDocument
import kotlin.time.Instant
import kotlinx.datetime.LocalDate
import kotlinx.serialization.Contextual
import kotlinx.serialization.Serializable

/*
 功能：玩家主档持久化文档（集合名：Player），由 Game 侧 PlayerActor 串行独占修改并周期存盘。
 */
@Serializable
data class DbPlayer(
    override val _id: Long,
    val accountId: String,
    val nickname: String,
    val avatarId: Int = 1,
    val frameId: Int = 1,
    val sectorId: Int = 1,
    val ticTacToeStats: TicTacToePlayerStats = TicTacToePlayerStats(),
    @Contextual val lastModuleSyncDay: LocalDate? = null,
    @Contextual val createdAt: Instant,
    @Contextual val lastLoginAt: Instant,
    @Contextual val lastLogoutAt: Instant? = null,
) : DbDocument<Long>
