package game.game.modules.account.actor

import game.common.actor.ActorStateBase
import game.common.db.DbAccount

/*
 功能：账号维度 Akka Actor 独占状态，保存当前 MongoDB 占位文档、关联会话 ID 与已登录角色 ID。
 */
class AccountActorState(
    var dbAccount: DbAccount,
    var sessionId: Long,
    var playerLoggedIn: Boolean = false,
) : ActorStateBase<AccountActorId>
