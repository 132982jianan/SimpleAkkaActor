package game.game.modules.player.manager

import com.google.protobuf.Message
import game.common.context.NodeContext
import game.common.db.DbPlayer
import game.common.modules.account.config.AccountConfigModule
import game.common.modules.event.EventService
import game.common.mongo.Db
import game.common.nacos.NodeId
import game.common.proto.ClientMsgProtocol
import game.common.rpc.Cluster
import game.common.service.IService
import game.common.service.SingletonFactory
import game.common.time.GameClock
import game.game.clientMessage.registry.PlayerRequestRegistry
import game.game.modules.event.model.PlayerLoginAfterSyncEventData
import game.game.modules.event.model.PlayerLoginEventData
import game.game.modules.event.model.PlayerSyncModuleDataEventData
import game.game.modules.player.actor.PlayerActor
import game.game.modules.player.actor.PlayerActorState
import game.game.modules.session.SessionService
import game.proto.ErrorCode
import game.proto.GameType
import game.proto.PlayerDayChangedPush
import game.proto.PlayerInfoPush
import game.proto.PlayerLoginFinishPush
import game.proto.PlayerLoginResp
import game.rpc.proto.CenterPlayerOfflineAsk
import game.rpc.proto.CenterPlayerOnlineAsk
import game.rpc.proto.CenterQueryTicTacToeRoomAsk
import game.rpc.proto.GameBroadcastAnswer
import game.rpc.proto.GameBroadcastAsk
import game.rpc.proto.GamePushPlayerAnswer
import game.rpc.proto.GamePushPlayerAsk
import game.rpc.proto.PlayerCheckDayAnswer
import game.rpc.proto.PlayerCheckDayAsk
import game.rpc.proto.PlayerClientMsgAnswer
import game.rpc.proto.PlayerClientMsgAsk
import game.rpc.proto.PlayerHeartbeatAnswer
import game.rpc.proto.PlayerHeartbeatAsk
import game.rpc.proto.PlayerLoginAnswer
import game.rpc.proto.PlayerLoginAsk
import game.rpc.proto.PlayerLogoutAnswer
import game.rpc.proto.PlayerLogoutAsk
import game.rpc.proto.PlayerShutdownAnswer
import game.rpc.proto.PlayerShutdownAsk
import game.rpc.proto.RoomTicTacToeOfflineAsk
import game.rpc.proto.RoomTicTacToeReconnectAsk
import io.github.oshai.kotlinlogging.KotlinLogging
import kotlinx.coroutines.delay
import kotlinx.datetime.LocalDate

private val logger = KotlinLogging.logger {}

/*
 功能：玩家主档加载、登录事件编排、5 分钟差异存盘、跨天刷新、消息转发与断线重连恢复管理器。
 */
class PlayerManager : IService {
    private val sessionService: SessionService
        get() = SingletonFactory.getInst(SessionService::class.java)

    private val eventService: EventService
        get() = SingletonFactory.getInst(EventService::class.java)

    private val playerRequestRegistry: PlayerRequestRegistry
        get() = SingletonFactory.getInst(PlayerRequestRegistry::class.java)

    /*
     功能：处理角色登录，建档/读档、登记 Center 在线路由、执行三段登录事件并触发井字棋断线重连恢复。
     */
    suspend fun handlePlayerLogin(playerActor: PlayerActor, ask: PlayerLoginAsk): PlayerLoginAnswer {
        val playerId = playerActor.actorId.playerId
        val nowInstant = GameClock.now()
        val nowMillis = nowInstant.toEpochMilliseconds()
        val currentBusinessDay = currentShanghaiDate()

        val existing = Db.dbPlayer.findOne(playerId)
        val dbPlayer = if (existing == null) {
            val created = DbPlayer(
                _id = playerId,
                accountId = ask.accountId,
                nickname = ask.loginName,
                sectorId = ask.sectorId,
                lastModuleSyncDay = currentBusinessDay,
                createdAt = nowInstant,
                lastLoginAt = nowInstant,
            )
            Db.dbPlayer.insert(created)
            created
        } else {
            existing.copy(
                sectorId = ask.sectorId,
                lastLoginAt = nowInstant,
            )
        }

        val lastSyncDay = dbPlayer.lastModuleSyncDay
        val isNewDay = lastSyncDay == null || currentBusinessDay > lastSyncDay
        val syncedDbPlayer = if (lastSyncDay != currentBusinessDay) {
            dbPlayer.copy(lastModuleSyncDay = currentBusinessDay)
        } else {
            dbPlayer
        }

        val state = PlayerActorState(
            playerId = playerId,
            sessionId = ask.sessionId,
            dbPlayer = syncedDbPlayer,
            lastSavedPlayer = existing ?: syncedDbPlayer,
            lastSavedAtMillis = nowMillis,
        )
        playerActor.state = state

        // 向 Center 登记在线路由
        val selfGameNodeId = NodeContext.selfNodeIdValue
        Cluster.callCenter { stub ->
            stub.playerOnline(
                CenterPlayerOnlineAsk.newBuilder()
                    .setPlayerId(playerId)
                    .setNickname(state.dbPlayer.nickname)
                    .setGameNodeId(selfGameNodeId)
                    .setSectorId(state.dbPlayer.sectorId)
                    .build(),
            )
        }

        // 查询 Center 是否存在未结束的井字棋对局
        val roomCheck = Cluster.callCenter { stub ->
            stub.queryTicTacToeRoom(
                CenterQueryTicTacToeRoomAsk.newBuilder().setPlayerId(playerId).build(),
            )
        }
        val inRoom = roomCheck != null && roomCheck.inRoom
        if (inRoom) {
            state.activeRoomId = roomCheck.roomId
            state.activeRoomNodeId = roomCheck.roomNodeId
        }

        // 1. 下发 PlayerLoginResp
        sendToPlayer(
            playerActor,
            PlayerLoginResp.newBuilder()
                .setCode(ErrorCode.ErrOk)
                .setPlayer(state.toPlayerBrief(online = true))
                .setSectorId(state.dbPlayer.sectorId)
                .setServerTime(nowMillis)
                .build(),
        )

        // 2. 发布三段登录事件：初始化 -> 模块数据同步 -> 推送登录完成 -> 同步后处理
        eventService.sendEventData(PlayerLoginEventData(playerActor))
        eventService.sendEventData(PlayerSyncModuleDataEventData(playerActor = playerActor, login = true, newDay = isNewDay))
        sendToPlayer(
            playerActor,
            PlayerLoginFinishPush.newBuilder()
                .setPlayerId(playerId)
                .setInRoom(inRoom)
                .setRoomId(state.activeRoomId)
                .setGameType(if (inRoom) GameType.GameTicTacToe else GameType.GameUnknown)
                .build(),
        )
        eventService.sendEventData(PlayerLoginAfterSyncEventData(playerActor))

        // 3. 若处于未结束对局中，向目标 Room 发起断线重连并自动推送全量棋盘快照
        if (inRoom) {
            val reconnectAnswer = Cluster.callTicTacToeRoom(NodeId(state.activeRoomNodeId)) { stub ->
                stub.playerReconnect(
                    RoomTicTacToeReconnectAsk.newBuilder()
                        .setRoomId(state.activeRoomId)
                        .setPlayerId(playerId)
                        .setNickname(state.dbPlayer.nickname)
                        .setNewGameNodeId(selfGameNodeId)
                        .build(),
                )
            }
            if (reconnectAnswer == null || !reconnectAnswer.ok) {
                state.clearActiveRoom()
            }
        }

        logger.info { "玩家角色登录完成: playerId=$playerId, nickname=${state.dbPlayer.nickname}, inRoom=$inRoom" }
        return PlayerLoginAnswer.newBuilder().setOk(true).build()
    }

    /*
     功能：在 PlayerActor 邮箱内串行分发客户端业务请求至对应领域的 AbsPlayerRequestHandler。
     */
    suspend fun handlePlayerClientMsg(playerActor: PlayerActor, ask: PlayerClientMsgAsk): PlayerClientMsgAnswer {
        if (!playerActor.hasState()) {
            return PlayerClientMsgAnswer.newBuilder().setOk(false).build()
        }
        val state = playerActor.state
        if (state.sessionId != ask.sessionId) {
            return PlayerClientMsgAnswer.newBuilder().setOk(false).build()
        }

        val handler = playerRequestRegistry.find<PlayerActor>(ask.msgId)
        if (handler == null) {
            val invalidPacket = ClientMsgProtocol.buildInvalidRequestReply(ask.msgId)
            sessionService.postSendRaw(
                sessionId = state.sessionId,
                msgId = invalidPacket.msgId,
                body = invalidPacket.body,
                accountId = state.dbPlayer.accountId,
                playerId = state.playerId,
            )
            return PlayerClientMsgAnswer.newBuilder().setOk(false).build()
        }

        val dispatched = handler.dispatchPlayerRequest(
            owner = playerActor,
            body = ask.body,
            accountId = state.dbPlayer.accountId,
            playerId = state.playerId,
        )
        if (!dispatched) {
            val invalidPacket = ClientMsgProtocol.buildInvalidRequestReply(ask.msgId)
            sessionService.postSendRaw(
                sessionId = state.sessionId,
                msgId = invalidPacket.msgId,
                body = invalidPacket.body,
                accountId = state.dbPlayer.accountId,
                playerId = state.playerId,
            )
        }
        return PlayerClientMsgAnswer.newBuilder().setOk(true).build()
    }

    /*
     功能：处理客户端心跳触发的周期检查，每 5 分钟对存在变更的主档执行一次差异存盘。
     */
    suspend fun handlePlayerHeartbeat(playerActor: PlayerActor, ask: PlayerHeartbeatAsk): PlayerHeartbeatAnswer {
        if (!playerActor.hasState()) {
            return PlayerHeartbeatAnswer.newBuilder().setOk(false).build()
        }
        val state = playerActor.state
        val nowMillis = GameClock.nowMillis()
        val intervalMillis = AccountConfigModule.playerSaveIntervalSec * 1000L
        if (nowMillis - state.lastSavedAtMillis >= intervalMillis && state.dbPlayer != state.lastSavedPlayer) {
            savePlayerIfDirty(state, force = false)
        }
        return PlayerHeartbeatAnswer.newBuilder().setOk(true).build()
    }

    /*
     功能：处理逻辑业务日变更检查，通知各模块按新业务日刷新并推送 PlayerDayChangedPush。
     */
    suspend fun handlePlayerCheckDay(playerActor: PlayerActor, ask: PlayerCheckDayAsk): PlayerCheckDayAnswer {
        if (!playerActor.hasState()) {
            return PlayerCheckDayAnswer.newBuilder().setOk(false).build()
        }
        val state = playerActor.state
        val currentBusinessDay = currentShanghaiDate()
        val lastSyncDay = state.dbPlayer.lastModuleSyncDay
        if (lastSyncDay == currentBusinessDay) {
            return PlayerCheckDayAnswer.newBuilder().setOk(true).build()
        }
        val isNewDay = lastSyncDay == null || currentBusinessDay > lastSyncDay
        state.dbPlayer = state.dbPlayer.copy(lastModuleSyncDay = currentBusinessDay)
        eventService.sendEventData(
            PlayerSyncModuleDataEventData(playerActor = playerActor, login = false, newDay = isNewDay),
        ) { subscriberClass, exception ->
            logger.error(exception) { "在线跨天模块刷新异常: playerId=${state.playerId}, module=${subscriberClass.simpleName}" }
        }
        sendToPlayer(
            playerActor,
            PlayerDayChangedPush.newBuilder()
                .setServerTime(GameClock.nowMillis())
                .setPlayer(state.toPlayerBrief(online = true))
                .build(),
        )
        return PlayerCheckDayAnswer.newBuilder().setOk(true).build()
    }

    /*
     功能：将 Center/Room 经 gRPC 投递给指定玩家的下行包转交其当前 SessionActor。
     */
    fun handlePushToPlayer(playerActor: PlayerActor, ask: GamePushPlayerAsk): GamePushPlayerAnswer {
        if (!playerActor.hasState()) {
            return GamePushPlayerAnswer.newBuilder().setOk(false).build()
        }
        val state = playerActor.state
        sessionService.postSendRaw(
            sessionId = state.sessionId,
            msgId = ask.msgId,
            body = ask.body,
            accountId = state.dbPlayer.accountId,
            playerId = state.playerId,
        )
        return GamePushPlayerAnswer.newBuilder().setOk(true).build()
    }

    /*
     功能：将 Center 广播包（如世界聊天）转发至当前在线玩家的 SessionActor。
     */
    fun handleBroadcastOnline(playerActor: PlayerActor, ask: GameBroadcastAsk): GameBroadcastAnswer {
        if (!playerActor.hasState()) {
            return GameBroadcastAnswer.newBuilder().setDeliveredCount(0).build()
        }
        val state = playerActor.state
        sessionService.postSendRaw(
            sessionId = state.sessionId,
            msgId = ask.msgId,
            body = ask.body,
            accountId = state.dbPlayer.accountId,
            playerId = state.playerId,
        )
        return GameBroadcastAnswer.newBuilder().setDeliveredCount(1).build()
    }

    /*
     功能：处理玩家登出下线：通知 Room 掉线态、注销 Center 在线、强制刷盘并停止 PlayerActor。
     */
    suspend fun handlePlayerLogout(playerActor: PlayerActor, ask: PlayerLogoutAsk): PlayerLogoutAnswer {
        if (!playerActor.hasState()) {
            playerActor.close()
            return PlayerLogoutAnswer.newBuilder().setOk(true).build()
        }
        val state = playerActor.state
        if (ask.sessionId != 0L && state.sessionId != ask.sessionId) {
            return PlayerLogoutAnswer.newBuilder().setOk(false).build()
        }
        cleanupAndStop(playerActor)
        return PlayerLogoutAnswer.newBuilder().setOk(true).build()
    }

    /*
     功能：处理停服兜底广播，强制保存主档并停止 PlayerActor。
     */
    suspend fun handlePlayerShutdown(playerActor: PlayerActor, ask: PlayerShutdownAsk): PlayerShutdownAnswer {
        if (playerActor.hasState()) {
            cleanupAndStop(playerActor)
        } else {
            playerActor.close()
        }
        return PlayerShutdownAnswer.newBuilder().setOk(true).build()
    }

    /*
     功能：向玩家推送最新 PlayerInfoPush（战绩或档案变化时调用）。
     */
    fun pushPlayerInfo(playerActor: PlayerActor) {
        val state = playerActor.state
        sendToPlayer(
            playerActor,
            PlayerInfoPush.newBuilder()
                .setPlayer(state.toPlayerBrief(online = true))
                .build(),
        )
    }

    /*
     功能：向指定玩家当前会话发送结构化下行消息。
     */
    fun sendToPlayer(playerActor: PlayerActor, message: Message) {
        val state = playerActor.state
        sessionService.postSendMessage(
            sessionId = state.sessionId,
            message = message,
            accountId = state.dbPlayer.accountId,
            playerId = state.playerId,
        )
    }

    private suspend fun cleanupAndStop(playerActor: PlayerActor) {
        val state = playerActor.state
        if (state.isInRoom()) {
            val roomId = state.activeRoomId
            val roomNodeId = state.activeRoomNodeId
            Cluster.postTicTacToeRoom(NodeId(roomNodeId)) { stub ->
                stub.playerOffline(
                    RoomTicTacToeOfflineAsk.newBuilder()
                        .setRoomId(roomId)
                        .setPlayerId(state.playerId)
                        .build(),
                )
            }
        }
        val selfGameNodeId = NodeContext.selfNodeIdValue
        Cluster.postCenter { stub ->
            stub.playerOffline(
                CenterPlayerOfflineAsk.newBuilder()
                    .setPlayerId(state.playerId)
                    .setGameNodeId(selfGameNodeId)
                    .build(),
            )
        }
        state.dbPlayer = state.dbPlayer.copy(lastLogoutAt = GameClock.now())
        savePlayerIfDirty(state, force = true)
        playerActor.close()
    }

    private suspend fun savePlayerIfDirty(state: PlayerActorState, force: Boolean) {
        if (!force && state.dbPlayer == state.lastSavedPlayer) {
            return
        }
        val maxRetries = if (force) 3 else 1
        repeat(maxRetries) { attempt ->
            try {
                if (Db.dbPlayer.replace(state.dbPlayer)) {
                    state.lastSavedPlayer = state.dbPlayer
                    state.lastSavedAtMillis = GameClock.nowMillis()
                    return
                }
            } catch (exception: Throwable) {
                logger.error(exception) { "保存 DbPlayer 失败: playerId=${state.playerId}, attempt=${attempt + 1}" }
            }
            if (attempt + 1 < maxRetries) {
                delay(100L * (attempt + 1))
            }
        }
    }

    private fun currentShanghaiDate(): LocalDate {
        val zoned = GameClock.nowZoned()
        return LocalDate(zoned.year, zoned.monthValue, zoned.dayOfMonth)
    }
}
