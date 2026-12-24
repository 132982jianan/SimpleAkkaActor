package game.common.actor

import akka.actor.Props
import com.google.protobuf.MessageLite
import game.common.coroutine.Dispatcher
import io.github.oshai.kotlinlogging.KotlinLogging
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.launch
import kotlinx.coroutines.withTimeoutOrNull
import java.util.concurrent.ConcurrentHashMap

private val logger = KotlinLogging.logger {}

/*
 功能：同类 ActorId 的运行时实例组，底层为每个 ActorId 原子创建独立 Akka Classic ActorRef，并保证邮箱纯 Protobuf 通信。
 */
class ActorGroup<ActorId : ActorIdBase, ActorState : ActorStateBase<ActorId>>(
    private val registry: ActorRegistry<ActorId, ActorState>,
) {
    val scope: CoroutineScope = CoroutineScope(SupervisorJob() + Dispatcher.Actor)

    private val actorId2ActorMap = ConcurrentHashMap<ActorId, Actor<ActorId, ActorState>>()

    @Volatile
    private var acceptingSpawn: Boolean = true

    /*
     功能：使用原生 Protobuf 消息异步投递到目标 Akka Actor（fire-and-forget）。
     */
    fun <Ask : MessageLite> postProto(
        actorId: ActorId,
        proto: Ask,
        initialState: ActorState? = null,
    ): Unit? {
        val task = registry.getProtoTask<Ask, MessageLite>(proto::class)
        if (task == null) {
            logger.warn { "未找到 Protobuf 消息处理器: actorId=$actorId, proto=${proto::class.simpleName}" }
            return null
        }
        require(initialState == null || (task.spawn && !task.request)) {
            "初始状态只能随创建 Actor 的消息传入"
        }
        if (!dispatchAsync(actorId, proto, task.spawn, task.request, initialState)) {
            return null
        }
        return Unit
    }

    /*
     功能：使用原生 Protobuf 消息挂起调用目标 Akka Actor，并直接返回原生 Protobuf Answer。
     */
    suspend fun <Ask : MessageLite, Answer : MessageLite> callProto(
        actorId: ActorId,
        proto: Ask,
    ): Answer? {
        val task = registry.getProtoTask<Ask, Answer>(proto::class)
        if (task == null) {
            logger.warn { "未找到 Protobuf 消息处理器: actorId=$actorId, proto=${proto::class.simpleName}" }
            return null
        }
        val targetActor = resolveActorSuspend(actorId, task.spawn, task.request, null) ?: return null
        return try {
            targetActor.askProto<Answer>(proto)
        } catch (cancellationException: CancellationException) {
            throw cancellationException
        } catch (_: ActorNotFoundException) {
            null
        }
    }

    private suspend fun resolveActorSuspend(
        actorId: ActorId,
        canSpawn: Boolean,
        canRequest: Boolean,
        initialState: ActorState?,
    ): Actor<ActorId, ActorState>? {
        while (true) {
            val existingActor = actorId2ActorMap[actorId]
            if (existingActor != null) {
                if (!existingActor.isClosed()) {
                    if (!canRequest) {
                        return null
                    }
                    return existingActor
                }
                if (!canSpawn || !acceptingSpawn) {
                    return null
                }
                existingActor.join()
                continue
            }

            if (!canSpawn || !acceptingSpawn) {
                return null
            }

            val candidateActor = Actor(actorId, this)
            if (initialState != null) {
                candidateActor.state = initialState
            }
            val racedActor = actorId2ActorMap.putIfAbsent(actorId, candidateActor)
            if (racedActor == null) {
                spawnAkkaActor(candidateActor)
                return candidateActor
            }
        }
    }

    private fun dispatchAsync(
        actorId: ActorId,
        proto: MessageLite,
        canSpawn: Boolean,
        canRequest: Boolean,
        initialState: ActorState?,
    ): Boolean {
        while (true) {
            val existingActor = actorId2ActorMap[actorId]
            if (existingActor != null) {
                if (!existingActor.isClosed()) {
                    if (!canRequest) {
                        return false
                    }
                    if (existingActor.tellProto(proto)) {
                        return true
                    }
                    if (!existingActor.isClosed()) {
                        return false
                    }
                }
                if (!canSpawn || !acceptingSpawn) {
                    return false
                }
                scope.launch {
                    existingActor.join()
                    val recreated = resolveActorSuspend(actorId, canSpawn, canRequest, initialState)
                    recreated?.tellProto(proto)
                }
                return true
            }

            if (!canSpawn || !acceptingSpawn) {
                return false
            }

            val candidateActor = Actor(actorId, this)
            if (initialState != null) {
                candidateActor.state = initialState
            }
            val racedActor = actorId2ActorMap.putIfAbsent(actorId, candidateActor)
            if (racedActor == null) {
                spawnAkkaActor(candidateActor)
                candidateActor.tellProto(proto)
                return true
            }
        }
    }

    private fun spawnAkkaActor(actor: Actor<ActorId, ActorState>) {
        val system = AkkaSystemManager.getOrStart()
        val actorName = AkkaSystemManager.nextActorName(actor.actorId.toString())
        val props = Props.create(AkkaCoroutineActor::class.java) {
            AkkaCoroutineActor(actor, registry)
        }
        actor.actorRef = system.actorOf(props, actorName)
    }

    /*
     功能：向当前组内所有活跃 Akka Actor 广播原生 Protobuf 消息。
     */
    fun <Ask : MessageLite> broadcastProto(proto: Ask): Int {
        val task = registry.getProtoTask<Ask, MessageLite>(proto::class)
        if (task == null || !task.request) {
            return 0
        }
        var count = 0
        for (actor in actorId2ActorMap.values) {
            if (!actor.isClosed() && actor.tellProto(proto)) {
                count++
            }
        }
        return count
    }

    /*
     功能：停止接收新 Actor 创建请求。
     */
    fun closeAccepting() {
        acceptingSpawn = false
    }

    /*
     功能：挂起等待组内全部活跃 Actor 退出。
     */
    suspend fun join(timeoutMillis: Long = 10_000L) {
        val snapshot = actorId2ActorMap.values.toList()
        withTimeoutOrNull(timeoutMillis) {
            for (actor in snapshot) {
                actor.join()
            }
        }
    }

    /*
     功能：关闭组内全部 Actor 并释放组级协程作用域。
     */
    suspend fun shutdown(timeoutMillis: Long = 5_000L) {
        closeAccepting()
        val snapshot = actorId2ActorMap.values.toList()
        for (actor in snapshot) {
            actor.close()
        }
        withTimeoutOrNull(timeoutMillis) {
            for (actor in snapshot) {
                actor.join()
            }
        }
        actorId2ActorMap.clear()
        scope.cancel()
    }

    internal fun remove(actorId: ActorId, actor: Actor<ActorId, ActorState>) {
        actorId2ActorMap.remove(actorId, actor)
    }
}
