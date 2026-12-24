package game.game.modules.event.model

import game.common.modules.event.model.IEventData
import game.game.modules.player.model.Player

/*
 功能：玩家登录及跨天模块数据同步事件数据。
 */
data class PlayerSyncModuleDataEventData(
    val player: Player,
    val login: Boolean,
    val newDay: Boolean,
) : IEventData
