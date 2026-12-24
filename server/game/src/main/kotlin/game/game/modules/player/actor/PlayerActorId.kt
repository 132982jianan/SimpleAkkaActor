package game.game.modules.player.actor

import game.common.actor.ActorIdBase

/*
 功能：玩家维度 Akka Actor 唯一标识。
 */
data class PlayerActorId(
    val playerId: Long,
) : ActorIdBase {
    override fun toString(): String {
        return "PlayerActor($playerId)"
    }
}
