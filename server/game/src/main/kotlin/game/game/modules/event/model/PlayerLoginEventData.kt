package game.game.modules.event.model

import game.common.modules.event.model.IEventData
import game.game.modules.player.model.Player

/*
 功能：玩家登录初始化事件数据。
 */
data class PlayerLoginEventData(
    val player: Player,
) : IEventData
