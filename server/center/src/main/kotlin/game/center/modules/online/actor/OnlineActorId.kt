package game.center.modules.online.actor

import game.common.actor.ActorIdBase

/*
 功能：Center 在线会话管理 Akka Actor 单例标识。
 */
data object OnlineActorId : ActorIdBase {
    override fun toString(): String {
        return "OnlineActor"
    }
}
