package game.game.modules.session.actor

import game.common.actor.ActorStateBase
import io.netty.channel.Channel

/*
 功能：客户端 WebSocket 会话 Akka Actor 独占本地状态，持有 Netty Channel 与已绑定账号 ID。
 */
class SessionActorState(
    val channel: Channel,
    var accountId: String? = null,
) : ActorStateBase<SessionActorId>
