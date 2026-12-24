package game.game.modules.session.actor

import game.common.actor.Actor

/*
 功能：客户端 WebSocket 会话 Akka Actor 类型别名。
 */
typealias SessionActor = Actor<SessionActorId, SessionActorState>
