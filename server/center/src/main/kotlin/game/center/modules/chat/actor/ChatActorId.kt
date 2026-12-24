package game.center.modules.chat.actor

import game.common.actor.ActorIdBase

/*
 功能：Center 世界聊天 Akka Actor 单例标识。
 */
data object ChatActorId : ActorIdBase {
    override fun toString(): String {
        return "ChatActor"
    }
}
