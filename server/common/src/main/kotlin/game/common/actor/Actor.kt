package game.common.actor

import akka.actor.ActorRef
import akka.actor.Cancellable
import akka.pattern.Patterns
import com.google.protobuf.MessageLite
import game.rpc.proto.ActorTimerTickAsk
import io.github.oshai.kotlinlogging.KotlinLogging
import kotlinx.coroutines.CompletableDeferred
import kotlinx.coroutines.future.await
import java.time.Duration
import java.util.concurrent.ConcurrentHashMap
import java.util.concurrent.atomic.AtomicLong
import kotlin.time.Duration as KotlinDuration

private val logger = KotlinLogging.logger {}

/*
 功能：基于 Akka Classic 本地 ActorRef 的组合式 Actor 容器，封装 ActorState、纯 Protobuf 通信、定时器与关闭生命周期。
 */
class Actor<ActorId : ActorIdBase, ActorState : ActorStateBase<ActorId>>(
    val actorId: ActorId,
    private val actorGroup: ActorGroup<ActorId, ActorState>,
) {
    lateinit var state: ActorState

    internal lateinit var actorRef: ActorRef

    @Volatile
    private var closed: Boolean = false

    internal var onCloseRequested: (() -> Unit)? = null

    private val completed = CompletableDeferred<Unit>()
    private val closeHooks = mutableListOf<suspend () -> Unit>()
    private val timerSeq = AtomicLong(0L)
    private val timerId2ActionMap = ConcurrentHashMap<Long, suspend () -> Unit>()
    private val timerId2CancellableMap = ConcurrentHashMap<Long, Cancellable>()

    /*
     功能：判断 ActorState 是否已完成初始化。
     */
    fun hasState(): Boolean {
        return ::state.isInitialized
    }

    /*
     功能：判断 Actor 是否已进入关闭流程。
     */
    fun isClosed(): Boolean {
        return closed
    }

    /*
     功能：注册 Actor 停止时执行的异步关闭钩子。
     */
    fun onClose(hook: suspend () -> Unit) {
        closeHooks.add(hook)
    }

    /*
     功能：在当前 Actor 上调度一次性延迟任务；到期后由 Akka 调度器向自身邮箱投递原生 Protobuf ActorTimerTickAsk。
     */
    fun timer(delay: KotlinDuration, action: suspend () -> Unit): Cancellable {
        require(delay.isFinite() && !delay.isNegative()) { "定时器延迟必须为非负有限时长: $delay" }
        val timerId = timerSeq.incrementAndGet()
        timerId2ActionMap[timerId] = action
        val system = AkkaSystemManager.getOrStart()
        val tickProto = ActorTimerTickAsk.newBuilder().setTimerId(timerId).build()
        val cancellable = system.scheduler().scheduleOnce(
            Duration.ofMillis(delay.inWholeMilliseconds),
            actorRef,
            tickProto,
            system.dispatcher(),
            ActorRef.noSender(),
        )
        timerId2CancellableMap[timerId] = cancellable
        return cancellable
    }

    internal suspend fun executeTimerTickInternal(timerId: Long) {
        timerId2CancellableMap.remove(timerId)
        val action = timerId2ActionMap.remove(timerId) ?: return
        if (!closed) {
            action()
        }
    }

    internal fun tellProto(proto: MessageLite): Boolean {
        if (closed) {
            return false
        }
        actorRef.tell(proto, ActorRef.noSender())
        return true
    }

    @Suppress("UNCHECKED_CAST")
    internal suspend fun <Answer : MessageLite> askProto(
        proto: MessageLite,
        timeoutMillis: Long = 10_000L,
    ): Answer {
        if (closed) {
            throw ActorNotFoundException(actorId)
        }
        val reply = Patterns.ask(actorRef, proto, Duration.ofMillis(timeoutMillis))
            .toCompletableFuture()
            .await()
        return reply as Answer
    }

    /*
     功能：主动请求关闭当前 Actor（关闭后自动取消未触发定时任务并执行 onClose 钩子）。
     */
    fun close() {
        if (!closed) {
            closed = true
            cancelAllTimers()
            onCloseRequested?.invoke()
        }
    }

    /*
     功能：挂起等待当前 Actor 彻底退出且关闭钩子执行完毕。
     */
    suspend fun join() {
        completed.await()
    }

    internal fun markClosedInternal() {
        closed = true
        cancelAllTimers()
    }

    internal suspend fun runCloseHooksInternal() {
        for (hook in closeHooks) {
            try {
                hook()
            } catch (exception: Throwable) {
                logger.error(exception) { "Actor[$actorId] 执行关闭钩子异常" }
            }
        }
    }

    internal fun finishLifecycleInternal() {
        actorGroup.remove(actorId, this)
        completed.complete(Unit)
    }

    private fun cancelAllTimers() {
        timerId2ActionMap.clear()
        val iter = timerId2CancellableMap.values.iterator()
        while (iter.hasNext()) {
            try {
                iter.next().cancel()
            } catch (_: Throwable) {
            }
            iter.remove()
        }
    }
}
