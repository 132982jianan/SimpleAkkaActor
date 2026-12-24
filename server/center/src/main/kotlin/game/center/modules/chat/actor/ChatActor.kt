package game.center.modules.chat.actor

import game.common.actor.Actor

/*
 功能：Center 世界聊天 Akka Actor 类型别名。
 */
typealias ChatActor = Actor<ChatActorId, ChatActorState>
