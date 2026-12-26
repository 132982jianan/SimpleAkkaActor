package game.game.modules.event.model

import game.common.modules.event.model.IEventData
import game.game.modules.player.actor.PlayerActor

/*
 功能：玩家登录初始化事件数据。
 */
data class PlayerLoginEventData(
    val playerActor: PlayerActor,
) : IEventData
