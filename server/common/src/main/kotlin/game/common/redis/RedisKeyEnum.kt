package game.common.redis

/*
 功能：Redis Key 集中管理枚举，禁止在业务代码中散落硬编码键名。
 */
enum class RedisKeyEnum(
    val key: String,
    val expireSeconds: Long = 0L,
) {
    /**
     * 分布式逻辑时间偏移量（毫秒）
     */
    GAME_TIME_OFFSET("game:time_offset"),

    /**
     * 通用分布式互斥锁前缀（仅用于分布式逻辑时钟写入保护）
     */
    LOCK("game:lock:", 10L),
    ;

    fun buildKey(vararg parts: String): String {
        if (parts.isEmpty()) {
            return key
        }
        return key + parts.joinToString(":")
    }

    companion object {
        /*
         功能：启动期校验枚举中是否存在重复的 Redis Key 前缀。
         */
        fun checkDuplicateKeys() {
            val seenKeySet = hashSetOf<String>()
            for (redisKeyEnum in entries) {
                require(seenKeySet.add(redisKeyEnum.key)) {
                    "存在重复的 RedisKeyEnum 定义: ${redisKeyEnum.name}(${redisKeyEnum.key})"
                }
            }
        }
    }
}
