package game.common.mongo

import com.mongodb.client.model.Indexes
import com.mongodb.kotlin.client.coroutine.MongoDatabase
import game.common.db.DbAccount
import game.common.db.DbGlobal
import game.common.db.DbPlayer
import game.common.db.DbTicTacToeRecord

/*
 功能：全局 MongoDB 集合统一注册入口（Global / Account / Player / TicTacToeRecord）。
 */
object Db {
    lateinit var dbGlobal: DbCollection<Int, DbGlobal>
        private set
    lateinit var dbAccount: DbCollection<String, DbAccount>
        private set
    lateinit var dbPlayer: DbCollection<Long, DbPlayer>
        private set
    lateinit var dbTicTacToeRecord: DbCollection<Long, DbTicTacToeRecord>
        private set

    /*
     功能：使用默认已初始化的 MongoDatabase 注册全部集合并建索引。
     */
    suspend fun start() {
        start(Mongo.getDatabase())
    }

    /*
     功能：使用指定 MongoDatabase 注册业务集合并创建必要查询索引。
     */
    suspend fun start(database: MongoDatabase) {
        dbGlobal = DbCollection.create(database)
        dbAccount = DbCollection.create(database)
        dbPlayer = DbCollection.create(database)
        dbTicTacToeRecord = DbCollection.create(database)

        dbPlayer.createIndex(DbPlayer::accountId)
        dbPlayer.createIndex(DbPlayer::nickname)

        dbTicTacToeRecord.createIndex(
            Indexes.compoundIndex(
                Indexes.ascending("playerIds"),
                Indexes.descending("endedAt", "_id"),
            ),
        )
    }
}
