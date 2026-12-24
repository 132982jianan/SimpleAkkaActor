package game.center.modules.online.actor

import game.common.actor.Actor

/*
 功能：Center 在线会话 Akka Actor 类型别名。
 */
typealias OnlineActor = Actor<OnlineActorId, OnlineActorState>
