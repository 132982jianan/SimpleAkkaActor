package game.game.modules.player.actor

import game.common.actor.ActorStateBase
import game.common.db.DbPlayer
import game.proto.HeadProfile
import game.proto.PlayerBrief
import game.proto.TicTacToeStatsBrief

/*
 功能：玩家维度 Akka Actor 独占状态，封装会话绑定、主档、脏数据快照与井字棋匹配/房间状态。
 */
class PlayerActorState(
    val playerId: Long,
    var sessionId: Long,
    var dbPlayer: DbPlayer,
    var lastSavedPlayer: DbPlayer,
    var lastSavedAtMillis: Long,
    var matchingTicTacToe: Boolean = false,
    var activeRoomId: Long = 0L,
    var activeRoomNodeId: Int = 0,
) : ActorStateBase<PlayerActorId> {
    /*
     功能：判断玩家当前是否处于未结束井字棋房间中。
     */
    fun isInRoom(): Boolean {
        return activeRoomId > 0L && activeRoomNodeId > 0
    }

    /*
     功能：清空当前绑定的井字棋房间状态。
     */
    fun clearActiveRoom() {
        activeRoomId = 0L
        activeRoomNodeId = 0
    }

    /*
     功能：构建同步给客户端的 PlayerBrief 摘要结构。
     */
    fun toPlayerBrief(online: Boolean = true): PlayerBrief {
        val stats = dbPlayer.ticTacToeStats
        return PlayerBrief.newBuilder()
            .setPlayerId(dbPlayer._id)
            .setNickname(dbPlayer.nickname)
            .setOnline(online)
            .setHead(
                HeadProfile.newBuilder()
                    .setAvatarId(dbPlayer.avatarId)
                    .setFrameId(dbPlayer.frameId)
                    .build(),
            )
            .setSectorId(dbPlayer.sectorId)
            .setTicTacToeStats(
                TicTacToeStatsBrief.newBuilder()
                    .setWins(stats.wins)
                    .setLosses(stats.losses)
                    .setDraws(stats.draws)
                    .build(),
            )
            .build()
    }
}
