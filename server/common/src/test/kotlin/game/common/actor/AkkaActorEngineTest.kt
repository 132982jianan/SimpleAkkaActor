package game.common.actor

import akka.pattern.Patterns
import game.rpc.proto.PlayerHeartbeatAnswer
import game.rpc.proto.PlayerHeartbeatAsk
import game.rpc.proto.PlayerLogoutAnswer
import game.rpc.proto.PlayerLogoutAsk
import game.rpc.proto.SessionConnectedAnswer
import game.rpc.proto.SessionConnectedAsk
import kotlinx.coroutines.CompletableDeferred
import kotlinx.coroutines.async
import kotlinx.coroutines.awaitAll
import kotlinx.coroutines.delay
import kotlinx.coroutines.future.await
import kotlinx.coroutines.runBlocking
import org.junit.jupiter.api.AfterEach
import org.junit.jupiter.api.Test
import java.time.Duration
import java.util.concurrent.atomic.AtomicInteger
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertTrue
import kotlin.time.Duration.Companion.milliseconds

private data class TestActorId(val id: Long) : ActorIdBase {
    override fun toString(): String {
        return "TestActor($id)"
    }
}

private class TestActorState(var counter: Int = 0) : ActorStateBase<TestActorId>

private data class ForbiddenKotlinPayload(val text: String)

/*
 功能：验证 Akka 本地 Actor 引擎的严格串行性、纯 Protobuf 邮箱约束、定时器和关闭重建无竞态语义。
 */
class AkkaActorEngineTest {
    private val actorManagerService = ActorManagerService()

    @AfterEach
    fun tearDown() {
        runBlocking {
            actorManagerService.onShutdown()
        }
    }

    @Test
    fun `should process suspend protobuf calls strictly serially without interleaving`() {
        runBlocking {
            val activeInsideHandler = AtomicInteger(0)
            val maxConcurrent = AtomicInteger(0)

            actorManagerService.serve<TestActorId, TestActorState> {
                protoRequestSpawn<PlayerHeartbeatAsk, PlayerHeartbeatAnswer> { actor ->
                    if (!actor.hasState()) {
                        actor.state = TestActorState(0)
                    }
                    val concurrent = activeInsideHandler.incrementAndGet()
                    maxConcurrent.updateAndGet { prev -> maxOf(prev, concurrent) }
                    try {
                        val before = actor.state.counter
                        delay(10)
                        actor.state.counter = before + 1
                        PlayerHeartbeatAnswer.newBuilder().setOk(true).build()
                    } finally {
                        activeInsideHandler.decrementAndGet()
                    }
                }
            }

            val actorId = TestActorId(1L)
            val results = (1..20).map {
                async {
                    actorManagerService.callProto<TestActorId, PlayerHeartbeatAsk, PlayerHeartbeatAnswer>(
                        actorId,
                        PlayerHeartbeatAsk.getDefaultInstance(),
                    )
                }
            }.awaitAll()

            assertTrue(results.all { it?.ok == true })
            assertEquals(1, maxConcurrent.get(), "Akka Actor 挂起期间绝不允许并发交错")
        }
    }

    @Test
    fun `should reject non-protobuf kotlin data class sent directly to akka actor mailbox`() {
        runBlocking {
            var capturedActorRef: akka.actor.ActorRef? = null
            actorManagerService.serve<TestActorId, TestActorState> {
                protoRequestSpawn<SessionConnectedAsk, SessionConnectedAnswer> { actor ->
                    actor.state = TestActorState(1)
                    capturedActorRef = actor.actorRef
                    SessionConnectedAnswer.newBuilder().setOk(true).build()
                }
            }

            val answer = actorManagerService.callProto<TestActorId, SessionConnectedAsk, SessionConnectedAnswer>(
                TestActorId(2L),
                SessionConnectedAsk.getDefaultInstance(),
            )
            assertEquals(true, answer?.ok)

            val ref = requireNotNull(capturedActorRef)
            assertFailsWith<IllegalArgumentException> {
                Patterns.ask(ref, ForbiddenKotlinPayload("forbidden"), Duration.ofSeconds(3))
                    .toCompletableFuture()
                    .await()
            }
        }
    }

    @Test
    fun `should fire akka protobuf timer serially inside actor and respawn cleanly after close`() {
        runBlocking {
            val timerFired = CompletableDeferred<Int>()
            val closeHookCompleted = AtomicInteger(0)

            actorManagerService.serve<TestActorId, TestActorState> {
                protoRequestSpawn<PlayerHeartbeatAsk, PlayerHeartbeatAnswer> { actor, spawning ->
                    if (spawning) {
                        actor.state = TestActorState(10)
                        actor.onClose {
                            delay(30)
                            closeHookCompleted.incrementAndGet()
                        }
                        actor.timer(40.milliseconds) {
                            actor.state.counter += 5
                            timerFired.complete(actor.state.counter)
                        }
                    }
                    PlayerHeartbeatAnswer.newBuilder().setOk(true).build()
                }
                protoRequest<PlayerLogoutAsk, PlayerLogoutAnswer> { actor ->
                    actor.close()
                    PlayerLogoutAnswer.newBuilder().setOk(true).build()
                }
            }

            val actorId = TestActorId(3L)
            actorManagerService.callProto<TestActorId, PlayerHeartbeatAsk, PlayerHeartbeatAnswer>(
                actorId,
                PlayerHeartbeatAsk.getDefaultInstance(),
            )
            assertEquals(15, timerFired.await())

            val logoutAnswer = actorManagerService.callProto<TestActorId, PlayerLogoutAsk, PlayerLogoutAnswer>(
                actorId,
                PlayerLogoutAsk.getDefaultInstance(),
            )
            assertEquals(true, logoutAnswer?.ok)

            // 紧接着重建同一 ActorId：必须等待旧实例 closeHook 完成后才能启动新实例
            val respawnAnswer = actorManagerService.callProto<TestActorId, PlayerHeartbeatAsk, PlayerHeartbeatAnswer>(
                actorId,
                PlayerHeartbeatAsk.getDefaultInstance(),
            )
            assertEquals(true, respawnAnswer?.ok)
            assertEquals(1, closeHookCompleted.get())
        }
    }
}
