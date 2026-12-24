package game.common.actor

import akka.actor.ActorSystem
import com.typesafe.config.ConfigFactory
import game.common.context.NodeContext
import io.github.oshai.kotlinlogging.KotlinLogging
import kotlinx.coroutines.future.await
import java.util.concurrent.atomic.AtomicLong

private val logger = KotlinLogging.logger {}

/*
 功能：管理本节点的 Akka Classic 本地 ActorSystem（仅启用 provider = local，不启用 akka-remote）。
 */
object AkkaSystemManager {
    private val actorNameSeq = AtomicLong(0L)

    @Volatile
    private var actorSystem: ActorSystem? = null

    /*
     功能：获取或惰性初始化本地 Akka ActorSystem。
     */
    @Synchronized
    fun getOrStart(): ActorSystem {
        val current = actorSystem
        if (current != null) {
            return current
        }
        val rawName = try {
            NodeContext.processName
        } catch (_: Throwable) {
            "simple-akka-local"
        }
        val systemName = sanitizeName(rawName)
        val config = ConfigFactory.parseString(
            """
            akka {
              loglevel = "INFO"
              log-dead-letters = 0
              log-dead-letters-during-shutdown = off
              actor {
                provider = local
                allow-java-serialization = off
              }
            }
            """.trimIndent(),
        )
        val created = ActorSystem.create(systemName, config)
        actorSystem = created
        logger.info { "Akka 本地 ActorSystem 启动完成: name=$systemName, provider=local" }
        return created
    }

    /*
     功能：生成合法且全局唯一的 Akka Actor 名称，避免快速销毁重建时触发名称冲突。
     */
    fun nextActorName(prefix: String): String {
        val safePrefix = sanitizeName(prefix).take(48)
        return "$safePrefix-g${actorNameSeq.incrementAndGet()}"
    }

    /*
     功能：优雅关闭本地 Akka ActorSystem。
     */
    suspend fun shutdown() {
        val current = synchronized(this) {
            val existing = actorSystem
            actorSystem = null
            existing
        } ?: return
        try {
            current.terminate()
            current.whenTerminated.toCompletableFuture().await()
            logger.info { "Akka 本地 ActorSystem 已优雅关闭: name=${current.name()}" }
        } catch (exception: Throwable) {
            logger.warn(exception) { "关闭 Akka ActorSystem 时发生异常: name=${current.name()}" }
        }
    }

    private fun sanitizeName(raw: String): String {
        val cleaned = raw.replace(Regex("[^a-zA-Z0-9_-]"), "_")
        if (cleaned.isEmpty() || !cleaned.first().isLetterOrDigit()) {
            return "a_$cleaned"
        }
        return cleaned
    }
}
