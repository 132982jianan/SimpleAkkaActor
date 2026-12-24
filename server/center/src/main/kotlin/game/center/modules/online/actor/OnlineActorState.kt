package game.center.modules.online.actor

import game.center.modules.online.model.CenterOnlineSession
import game.common.actor.ActorStateBase

/*
 功能：Center 在线会话 Akka Actor 独占内存状态。
 */
class OnlineActorState : ActorStateBase<OnlineActorId> {
    val playerId2CenterOnlineSessionMap: MutableMap<Long, CenterOnlineSession> = HashMap()
}
