package game.common.nacos

import kotlinx.serialization.Serializable

/*
 功能：服务端节点类型枚举（五类节点：portal / game / center / room / insight）。
 */
@Serializable
enum class NodeKind {
    portal,
    game,
    center,
    room,
    insight;

    companion object {
        fun fromString(value: String): NodeKind {
            return entries.firstOrNull { it.name.equals(value.trim(), ignoreCase = true) }
                ?: throw IllegalArgumentException("未知节点类型: $value，可选值: ${entries.joinToString()}")
        }
    }
}
