package game.common.modules.tictactoe

import com.mongodb.client.model.Filters
import com.mongodb.client.model.Sorts
import game.common.db.DbTicTacToeRecord
import game.common.modules.tictactoe.config.TicTacToeConfigModule
import game.common.mongo.Db
import game.common.service.IService

/*
 功能：井字棋历史战绩归档与查询公共领域入口，供 Room 归档终局记录、Game 查询玩家近期对局历史。
 */
class TicTacToeRecordService : IService {
    /*
     功能：持久化单局井字棋终局战绩文档到 MongoDB。
     */
    suspend fun saveRecord(record: DbTicTacToeRecord) {
        Db.dbTicTacToeRecord.insert(record)
    }

    /*
     功能：按终局时间倒序查询指定玩家最近的井字棋历史战绩列表。
     */
    suspend fun listPlayerRecords(playerId: Long): List<DbTicTacToeRecord> {
        val limit = TicTacToeConfigModule.recordListLimit
        return Db.dbTicTacToeRecord.findSortedLimit(
            filter = Filters.eq("playerIds", playerId),
            sort = Sorts.descending("endedAt", "_id"),
            limit = limit,
        )
    }
}
