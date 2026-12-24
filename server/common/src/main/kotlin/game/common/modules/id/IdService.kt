package game.common.modules.id

import game.common.context.NodeContext
import game.common.db.DbGlobal
import game.common.modules.id.model.IdGroup
import game.common.modules.id.model.PlayerId
import game.common.mongo.Db
import game.common.mongo.GlobalDb
import game.common.service.IService

/*
 功能：提供全服通用分布式发号服务，生成聊天、玩家、井字棋房间与战绩记录唯一 ID。
 */
class IdService : IService {
    private val chatIdGroup by lazy {
        val selfNode = NodeContext.selfNodeInfo
        require(selfNode.nodeId.id in 1..127) {
            "节点编号超出聊天发号器支持范围(1..127): ${selfNode.nodeId.id}"
        }
        val group = (selfNode.kind.ordinal shl 7) or selfNode.nodeId.id
        require(group in 0..1023)
        IdGroup(group)
    }

    /*
     功能：从本节点发号器生成全局唯一聊天消息 ID。
     */
    fun newChatId(): Long {
        return chatIdGroup.genId()
    }

    /*
     功能：分配 MongoDB 原子序列并结合区码生成玩家唯一 ID。
     */
    suspend fun newPlayerId(): PlayerId {
        val seq = Db.dbGlobal.inc(DbGlobal.ID, DbGlobal::seq, DbGlobal.SeqType.Player, 1)
        return PlayerId.genPlayerId(seq, GlobalDb.code)
    }

    /*
     功能：原子递增井字棋房间序列，返回新房间 ID。
     */
    suspend fun newTicTacToeRoomId(): Long {
        return Db.dbGlobal.inc(DbGlobal.ID, DbGlobal::seq, DbGlobal.SeqType.TicTacToeRoom, 1)
    }

    /*
     功能：原子递增井字棋战绩记录序列，返回新战绩记录 ID。
     */
    suspend fun newTicTacToeRecordId(): Long {
        return Db.dbGlobal.inc(DbGlobal.ID, DbGlobal::seq, DbGlobal.SeqType.TicTacToeRecord, 1)
    }
}
