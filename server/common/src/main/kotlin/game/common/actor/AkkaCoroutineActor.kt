package game.common.actor

import akka.actor.AbstractActor
import akka.actor.ActorRef
import akka.actor.Status
import com.google.protobuf.MessageLite
import game.common.coroutine.Dispatcher
import game.common.log.CallOrigin
import game.common.log.CallOriginContext
import game.rpc.proto.ActorTimerTickAnswer
import game.rpc.proto.ActorTimerTickAsk
import io.github.oshai.kotlinlogging.KotlinLogging
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.CoroutineName
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.ExperimentalCoroutinesApi
import kotlinx.coroutines.NonCancellable
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.channels.Channel
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

private val logger = KotlinLogging.logger {}

/*
 功能：Akka Classic 宿主 Actor，邮箱严格仅接收原生 Protobuf（MessageLite），内部以单协程顺序执行 suspend 业务处理器。
 */
internal class AkkaCoroutineActor<ActorId : ActorIdBase, ActorState : ActorStateBase<ActorId>>(
    private val actor: Actor<ActorId, ActorState>,
    private val registry: ActorRegistry<ActorId, ActorState>,
) : AbstractActor() {

    private val localWorkChannel = Channel<Pair<MessageLite, ActorRef>>(Channel.UNLIMITED)
    private val actorScope = CoroutineScope(SupervisorJob() + Dispatcher.Actor)
    private var processedFirstMessage: Boolean = false

    @OptIn(ExperimentalCoroutinesApi::class)
    override fun preStart() {
        super.preStart()
        actor.onCloseRequested = {
            localWorkChannel.close()
        }
        if (actor.isClosed()) {
            localWorkChannel.close()
        }
        val serialDispatcher = Dispatcher.Actor.limitedParallelism(1)
        val actorOrigin = CallOrigin.formatActor(actor.actorId)
        val selfRef = self
        actorScope.launch(
            serialDispatcher + CoroutineName("akka-actor-${actor.actorId}") + CallOriginContext(actorOrigin),
        ) {
            runSerialLoop(selfRef)
        }
    }

    override fun createReceive(): Receive {
        return receiveBuilder()
            .match(MessageLite::class.java) { protoMsg ->
                val senderRef = sender
                if (actor.isClosed()) {
                    if (senderRef != ActorRef.noSender()) {
                        senderRef.tell(Status.Failure(ActorNotFoundException(actor.actorId)), self)
                    }
                    return@match
                }
                val sent = localWorkChannel.trySend(protoMsg to senderRef)
                if (!sent.isSuccess && senderRef != ActorRef.noSender()) {
                    senderRef.tell(Status.Failure(ActorNotFoundException(actor.actorId)), self)
                }
            }
            .matchAny { unknown ->
                logger.error {
                    "Akka Actor[${actor.actorId}] 拒绝非 Protobuf 消息（严禁使用 Kotlin data class 通信）: ${unknown::class.qualifiedName}"
                }
                if (sender != ActorRef.noSender()) {
                    sender.tell(
                        Status.Failure(
                            IllegalArgumentException("Akka Actor 邮箱仅允许传输 Protobuf MessageLite: ${unknown::class.qualifiedName}"),
                        ),
                        self,
                    )
                }
            }
            .build()
    }

    private suspend fun runSerialLoop(selfRef: ActorRef) {
        try {
            for ((protoMsg, senderRef) in localWorkChannel) {
                if (actor.isClosed()) {
                    if (senderRef != ActorRef.noSender()) {
                        senderRef.tell(Status.Failure(ActorNotFoundException(actor.actorId)), selfRef)
                    }
                    continue
                }
                handleProtoMessage(protoMsg, senderRef, selfRef)
                if (actor.isClosed()) {
                    break
                }
            }
        } catch (cancellationException: CancellationException) {
            throw cancellationException
        } catch (exception: Throwable) {
            logger.error(exception) { "Akka Actor[${actor.actorId}] 串行消费循环异常退出" }
        } finally {
            actor.markClosedInternal()
            localWorkChannel.close()
            drainPending(selfRef)
            withContext(NonCancellable) {
                actor.runCloseHooksInternal()
            }
            actor.finishLifecycleInternal()
            context.stop(selfRef)
        }
    }

    private suspend fun handleProtoMessage(protoMsg: MessageLite, senderRef: ActorRef, selfRef: ActorRef) {
        // 内置定时器触发消息（ActorTimerTickAsk），回调保留在 Actor 本地内存中，邮箱仅传输 timerId
        if (protoMsg is ActorTimerTickAsk) {
            try {
                actor.executeTimerTickInternal(protoMsg.timerId)
                if (senderRef != ActorRef.noSender()) {
                    senderRef.tell(ActorTimerTickAnswer.newBuilder().setOk(true).build(), selfRef)
                }
            } catch (cancellationException: CancellationException) {
                throw cancellationException
            } catch (exception: Throwable) {
                logger.error(exception) { "Akka Actor[${actor.actorId}] 执行定时任务失败: timerId=${protoMsg.timerId}" }
                if (senderRef != ActorRef.noSender()) {
                    senderRef.tell(Status.Failure(exception), selfRef)
                }
            }
            return
        }

        val task = registry.getProtoTask<MessageLite, MessageLite>(protoMsg::class)
        if (task == null) {
            logger.warn { "Akka Actor[${actor.actorId}] 未找到 Protobuf 处理器: ${protoMsg::class.simpleName}" }
            if (senderRef != ActorRef.noSender()) {
                senderRef.tell(
                    Status.Failure(IllegalStateException("未注册处理器: ${protoMsg::class.simpleName}")),
                    selfRef,
                )
            }
            return
        }

        val spawning = !processedFirstMessage
        processedFirstMessage = true
        try {
            val answer = task.func(actor, protoMsg, spawning)
            if (senderRef != ActorRef.noSender()) {
                senderRef.tell(answer, selfRef)
            }
        } catch (cancellationException: CancellationException) {
            if (senderRef != ActorRef.noSender()) {
                senderRef.tell(Status.Failure(cancellationException), selfRef)
            }
            throw cancellationException
        } catch (exception: Throwable) {
            logger.error(exception) {
                "Akka Actor[${actor.actorId}] 处理消息失败: proto=${protoMsg::class.simpleName}"
            }
            if (senderRef != ActorRef.noSender()) {
                senderRef.tell(Status.Failure(exception), selfRef)
            }
        }
    }

    private fun drainPending(selfRef: ActorRef) {
        while (true) {
            val pending = localWorkChannel.tryReceive().getOrNull() ?: break
            val senderRef = pending.second
            if (senderRef != ActorRef.noSender()) {
                senderRef.tell(Status.Failure(ActorNotFoundException(actor.actorId)), selfRef)
            }
        }
    }

    internal fun requestStopFromActor() {
        localWorkChannel.close()
    }

    override fun postStop() {
        localWorkChannel.close()
        actorScope.cancel()
        super.postStop()
    }
}
