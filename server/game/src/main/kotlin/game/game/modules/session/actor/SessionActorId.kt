package game.game.modules.session.actor

import game.common.actor.ActorIdBase

/*
 功能：客户端 WebSocket 会话 Akka Actor 唯一标识。
 */
data class SessionActorId(
    val sessionId: Long,
) : ActorIdBase {
    override fun toString(): String {
        return "SessionActor($sessionId)"
    }
}
