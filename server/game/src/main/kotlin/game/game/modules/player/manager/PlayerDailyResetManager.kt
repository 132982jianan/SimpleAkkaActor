package game.game.modules.player.manager

import game.common.actor.ActorManagerService
import game.common.coroutine.Dispatcher
import game.common.service.IService
import game.common.service.SingletonFactory
import game.common.time.GameClock
import game.common.time.IGameTimeListener
import game.game.modules.player.actor.PlayerActorId
import game.rpc.proto.PlayerCheckDayAsk
import io.github.oshai.kotlinlogging.KotlinLogging
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Job
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.delay
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch

private val logger = KotlinLogging.logger {}

/*
 功能：在线玩家零点跨天调度管理器，按上海逻辑时钟调度广播 PlayerCheckDayAsk，并在 GM 调时后立即重新计算。
 */
class PlayerDailyResetManager : IService, IGameTimeListener {
    private val actorManagerService: ActorManagerService
        get() = SingletonFactory.getInst(ActorManagerService::class.java)

    private val scope = CoroutineScope(SupervisorJob() + Dispatcher.Scheduler)
    private var scheduleJob: Job? = null

    override suspend fun onAfterInit() {
        rescheduleNextMidnight()
    }

    /*
     功能：GM 调时后立即通知在线玩家检查业务日期，并重算下一次零点触发时间。
     */
    override fun onGameTimeApplied() {
        actorManagerService.broadcastProto(PlayerActorId::class, PlayerCheckDayAsk.getDefaultInstance())
        rescheduleNextMidnight()
    }

    override suspend fun onShutdown() {
        scheduleJob?.cancel()
        scope.cancel()
    }

    @Synchronized
    private fun rescheduleNextMidnight() {
        scheduleJob?.cancel()
        scheduleJob = scope.launch {
            while (isActive) {
                val nowMillis = GameClock.nowMillis()
                val nextMidnightMillis = GameClock.nextDayStartMillis()
                val waitMillis = (nextMidnightMillis - nowMillis + 200L).coerceAtLeast(1_000L)
                delay(waitMillis)
                val delivered = actorManagerService.broadcastProto(
                    PlayerActorId::class,
                    PlayerCheckDayAsk.getDefaultInstance(),
                )
                logger.info { "逻辑零点跨天广播完成: dayKey=${GameClock.currentDayKey()}, onlinePlayers=$delivered" }
            }
        }
    }
}
