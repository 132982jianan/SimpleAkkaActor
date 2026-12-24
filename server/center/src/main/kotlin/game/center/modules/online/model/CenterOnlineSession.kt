package game.center.modules.online.model

/*
 功能：Center 内存保存的玩家在线路由摘要。
 */
data class CenterOnlineSession(
    val playerId: Long,
    val nickname: String,
    val gameNodeId: Int,
    val sectorId: Int,
)
