package game.game.modules.event.model

import game.common.modules.event.model.IEventData
import game.game.modules.player.actor.PlayerActor

/*
 功能：玩家登录数据同步完成后的后置事件数据。
 */
data class PlayerLoginAfterSyncEventData(
    val playerActor: PlayerActor,
) : IEventData
