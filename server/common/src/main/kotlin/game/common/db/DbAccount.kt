package game.common.db

import game.common.mongo.DbDocument
import kotlin.time.Instant
import kotlinx.serialization.Contextual
import kotlinx.serialization.Serializable

/*
 功能：账号持久化文档（集合名：Account），用于 Game 跨服原子占位与互踢。
 */
@Serializable
data class DbAccount(
    override val _id: String,
    val loginName: String,
    val gameId: Int? = null,
    @Contextual val loginInstant: Instant? = null,
    val playerId: Long,
    val sectorId: Int = 1,
    @Contextual val createdAt: Instant,
) : DbDocument<String>
