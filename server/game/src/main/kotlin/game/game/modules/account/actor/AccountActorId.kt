package game.game.modules.account.actor

import game.common.actor.ActorIdBase

/*
 功能：账号维度 Akka Actor 唯一标识。
 */
data class AccountActorId(
    val accountId: String,
) : ActorIdBase {
    override fun toString(): String {
        return "AccountActor($accountId)"
    }
}
