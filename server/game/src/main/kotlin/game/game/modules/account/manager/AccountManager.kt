package game.game.modules.account.manager

import game.common.constant.GameConstants
import game.common.context.NodeContext
import game.common.db.DbAccount
import game.common.modules.account.config.AccountConfigModule
import game.common.modules.id.IdService
import game.common.mongo.Db
import game.common.nacos.NodeId
import game.common.proto.ClientMsgProtocol
import game.common.rpc.Cluster
import game.common.service.IService
import game.common.service.SingletonFactory
import game.game.clientMessage.registry.PlayerRequestRegistry
import game.game.modules.account.actor.AccountActor
import game.game.modules.account.actor.AccountActorState
import game.game.modules.player.PlayerService
import game.game.modules.session.SessionService
import game.proto.AccountLoginResp
import game.proto.ErrorCode
import game.proto.LogoutReason
import game.proto.PlayerLoginReq
import game.proto.PlayerLoginResp
import game.proto.SectorInfo
import game.proto.SectorListReq
import game.proto.SectorListResp
import game.rpc.proto.AccountHeartbeatAnswer
import game.rpc.proto.AccountHeartbeatAsk
import game.rpc.proto.AccountShutdownAnswer
import game.rpc.proto.AccountShutdownAsk
import game.rpc.proto.GameAccountLoginAnswer
import game.rpc.proto.GameAccountLoginAsk
import game.rpc.proto.GameAccountLogoutAnswer
import game.rpc.proto.GameAccountLogoutAsk
import game.rpc.proto.GameClientMsgAnswer
import game.rpc.proto.GameClientMsgAsk
import game.rpc.proto.GameKickAccountAnswer
import game.rpc.proto.GameKickAccountAsk
import game.rpc.proto.PlayerClientMsgAsk
import game.rpc.proto.PlayerHeartbeatAsk
import game.rpc.proto.PlayerLoginAsk
import game.rpc.proto.PlayerLogoutAsk
import io.github.oshai.kotlinlogging.KotlinLogging
import kotlin.time.Instant

private val logger = KotlinLogging.logger {}

/*
 功能：账号占位、跨服互踢、1 服选服与角色会话桥接管理器。
 */
class AccountManager : IService {
    private val idService: IdService
        get() = SingletonFactory.getInst(IdService::class.java)

    private val sessionService: SessionService
        get() = SingletonFactory.getInst(SessionService::class.java)

    private val playerService: PlayerService
        get() = SingletonFactory.getInst(PlayerService::class.java)

    private val playerRequestRegistry: PlayerRequestRegistry
        get() = SingletonFactory.getInst(PlayerRequestRegistry::class.java)

    /*
     功能：执行 MongoDB 原子占位与跨服互踢，占位成功后回发 AccountLoginResp（含默认 1 服信息）。
     */
    suspend fun handleAccountLogin(
        accountActor: AccountActor,
        ask: GameAccountLoginAsk,
        spawning: Boolean,
    ): GameAccountLoginAnswer {
        // 本 Game 已存在该 AccountActor：踢掉旧会话，拒绝本次登录（客户端重试即可成功）
        if (!spawning && accountActor.hasState()) {
            val oldState = accountActor.state
            logger.info { "同 Game 节点重复登录触发互踢: accountId=${ask.accountId}, oldSession=${oldState.sessionId}" }
            logoutAndClearOccupancy(accountActor, notifySessionKick = true, reason = LogoutReason.LogoutOtherLogin, message = "账号在其他设备登录")
            return GameAccountLoginAnswer.newBuilder()
                .setOk(false)
                .setErrorCode(ErrorCode.LoginAlreadyLogin)
                .setMessage("账号已在线，已踢出旧连接，请重新登录")
                .build()
        }

        val selfGameId = NodeContext.selfNodeIdValue
        val physicalNow = Instant.fromEpochMilliseconds(System.currentTimeMillis())
        val existingAccount = Db.dbAccount.findOne(ask.accountId)

        val occupiedAccount: DbAccount = if (existingAccount == null) {
            val newPlayerId = idService.newPlayerId().long
            val createdAccount = DbAccount(
                _id = ask.accountId,
                loginName = ask.loginName,
                gameId = selfGameId,
                loginInstant = physicalNow,
                playerId = newPlayerId,
                sectorId = AccountConfigModule.defaultSectorId,
                createdAt = physicalNow,
            )
            if (!Db.dbAccount.insert(createdAccount)) {
                kickForeignOccupier(ask.accountId, null)
                accountActor.close()
                return alreadyLoginAnswer()
            }
            createdAccount
        } else {
            val oldGameId = existingAccount.gameId
            if (oldGameId != null && oldGameId != selfGameId) {
                kickForeignOccupier(ask.accountId, existingAccount)
                accountActor.close()
                return alreadyLoginAnswer()
            }
            val updated = existingAccount.copy(
                gameId = selfGameId,
                loginInstant = physicalNow,
            )
            val replaced = Db.dbAccount.replaceOne(
                DbAccount::gameId,
                existingAccount.gameId,
                DbAccount::loginInstant,
                existingAccount.loginInstant,
                updated,
            )
            if (!replaced) {
                kickForeignOccupier(ask.accountId, null)
                accountActor.close()
                return alreadyLoginAnswer()
            }
            updated
        }

        accountActor.state = AccountActorState(
            dbAccount = occupiedAccount,
            sessionId = ask.sessionId,
            playerLoggedIn = false,
        )

        val defaultSector = buildDefaultSectorInfo(occupiedAccount)
        sessionService.postSendMessage(
            sessionId = ask.sessionId,
            message = AccountLoginResp.newBuilder()
                .setCode(ErrorCode.ErrOk)
                .setAccountId(occupiedAccount._id)
                .setDefaultSector(defaultSector)
                .build(),
            accountId = occupiedAccount._id,
            playerId = occupiedAccount.playerId,
        )
        return GameAccountLoginAnswer.newBuilder()
            .setOk(true)
            .setErrorCode(ErrorCode.ErrOk)
            .build()
    }

    /*
     功能：处理客户端上行业务请求，Account 阶段由本层 Handler 执行，角色登录后转发至 PlayerActor。
     */
    suspend fun handleAccountClientMsg(accountActor: AccountActor, ask: GameClientMsgAsk): GameClientMsgAnswer {
        if (!accountActor.hasState() || accountActor.state.sessionId != ask.sessionId) {
            return GameClientMsgAnswer.newBuilder().setOk(false).build()
        }
        val state = accountActor.state
        val accountHandler = playerRequestRegistry.find<AccountActor>(ask.msgId)
        if (accountHandler != null) {
            val dispatched = accountHandler.dispatchPlayerRequest(
                owner = accountActor,
                body = ask.body,
                accountId = state.dbAccount._id,
                playerId = state.dbAccount.playerId,
            )
            if (!dispatched) {
                val invalidPacket = ClientMsgProtocol.buildInvalidRequestReply(ask.msgId)
                sessionService.postSendRaw(
                    sessionId = state.sessionId,
                    msgId = invalidPacket.msgId,
                    body = invalidPacket.body,
                    accountId = state.dbAccount._id,
                    playerId = state.dbAccount.playerId,
                )
            }
            return GameClientMsgAnswer.newBuilder().setOk(true).build()
        }

        if (!state.playerLoggedIn) {
            val invalidPacket = ClientMsgProtocol.buildInvalidRequestReply(ask.msgId)
            sessionService.postSendRaw(
                sessionId = state.sessionId,
                msgId = invalidPacket.msgId,
                body = invalidPacket.body,
                accountId = state.dbAccount._id,
                playerId = state.dbAccount.playerId,
            )
            return GameClientMsgAnswer.newBuilder().setOk(false).build()
        }

        playerService.postPlayerClientMsg(
            playerId = state.dbAccount.playerId,
            ask = PlayerClientMsgAsk.newBuilder()
                .setSessionId(state.sessionId)
                .setMsgId(ask.msgId)
                .setBody(ask.body)
                .build(),
        )
        return GameClientMsgAnswer.newBuilder().setOk(true).build()
    }

    /*
     功能：处理获取区服列表请求，固定返回 1 服元数据。
     */
    suspend fun handleSectorList(accountActor: AccountActor, request: SectorListReq) {
        val state = accountActor.state
        val sector = buildDefaultSectorInfo(state.dbAccount)
        sessionService.postSendMessage(
            sessionId = state.sessionId,
            message = SectorListResp.newBuilder()
                .setCode(ErrorCode.ErrOk)
                .addSectors(sector)
                .build(),
            accountId = state.dbAccount._id,
            playerId = state.dbAccount.playerId,
        )
    }

    /*
     功能：处理选服角色登录请求（固定校验 1 服）并启动 PlayerActor 执行上线初始化。
     */
    suspend fun handlePlayerLogin(accountActor: AccountActor, request: PlayerLoginReq) {
        val state = accountActor.state
        val targetSectorId = AccountConfigModule.defaultSectorId
        if (request.sectorId != targetSectorId) {
            sessionService.postSendMessage(
                sessionId = state.sessionId,
                message = PlayerLoginResp.newBuilder()
                    .setCode(ErrorCode.LoginSectorNotFound)
                    .build(),
                accountId = state.dbAccount._id,
                playerId = state.dbAccount.playerId,
            )
            return
        }

        val loginAnswer = playerService.callPlayerLogin(
            playerId = state.dbAccount.playerId,
            ask = PlayerLoginAsk.newBuilder()
                .setAccountId(state.dbAccount._id)
                .setLoginName(state.dbAccount.loginName)
                .setSessionId(state.sessionId)
                .setSectorId(targetSectorId)
                .build(),
        )
        if (loginAnswer.ok) {
            state.playerLoggedIn = true
        } else {
            sessionService.postSendMessage(
                sessionId = state.sessionId,
                message = PlayerLoginResp.newBuilder()
                    .setCode(ErrorCode.ErrSystem)
                    .build(),
                accountId = state.dbAccount._id,
                playerId = state.dbAccount.playerId,
            )
        }
    }

    /*
     功能：转发心跳至已在线的 PlayerActor 驱动周期存盘检查。
     */
    fun handleAccountHeartbeat(accountActor: AccountActor, ask: AccountHeartbeatAsk): AccountHeartbeatAnswer {
        if (accountActor.hasState() && accountActor.state.sessionId == ask.sessionId && accountActor.state.playerLoggedIn) {
            playerService.postPlayerHeartbeat(accountActor.state.dbAccount.playerId, PlayerHeartbeatAsk.getDefaultInstance())
        }
        return AccountHeartbeatAnswer.newBuilder().setOk(true).build()
    }

    /*
     功能：处理会话断开带来的账号登出，通知 PlayerActor 强刷存盘后释放 MongoDB 占位。
     */
    suspend fun handleAccountLogout(accountActor: AccountActor, ask: GameAccountLogoutAsk): GameAccountLogoutAnswer {
        if (!accountActor.hasState() || accountActor.state.sessionId != ask.sessionId) {
            return GameAccountLogoutAnswer.newBuilder().setOk(false).build()
        }
        logoutAndClearOccupancy(accountActor, notifySessionKick = false, reason = ask.reason, message = "")
        return GameAccountLogoutAnswer.newBuilder().setOk(true).build()
    }

    /*
     功能：处理跨 Game 节点的互踢指令，踢出旧连接、刷盘并清空占位。
     */
    suspend fun handleKickAccount(accountActor: AccountActor, ask: GameKickAccountAsk): GameKickAccountAnswer {
        if (!accountActor.hasState()) {
            return GameKickAccountAnswer.newBuilder().setOk(false).build()
        }
        logoutAndClearOccupancy(accountActor, notifySessionKick = true, reason = ask.reason, message = ask.message)
        return GameKickAccountAnswer.newBuilder().setOk(true).build()
    }

    /*
     功能：处理 Game 节点优雅停服广播，先等待 PlayerActor 强刷存盘再释放账号占位。
     */
    suspend fun handleAccountShutdown(accountActor: AccountActor, ask: AccountShutdownAsk): AccountShutdownAnswer {
        if (accountActor.hasState()) {
            logoutAndClearOccupancy(
                accountActor = accountActor,
                notifySessionKick = false,
                reason = LogoutReason.LogoutServerShutdown,
                message = "服务器关闭",
            )
        } else {
            accountActor.close()
        }
        return AccountShutdownAnswer.newBuilder().setOk(true).build()
    }

    private suspend fun logoutAndClearOccupancy(
        accountActor: AccountActor,
        notifySessionKick: Boolean,
        reason: LogoutReason,
        message: String,
    ) {
        val state = accountActor.state
        if (state.playerLoggedIn) {
            state.playerLoggedIn = false
            playerService.callPlayerLogout(
                playerId = state.dbAccount.playerId,
                ask = PlayerLogoutAsk.newBuilder()
                    .setSessionId(state.sessionId)
                    .setReason(reason)
                    .build(),
            )
        }
        if (notifySessionKick) {
            sessionService.postSessionKick(state.sessionId, reason, message)
        }
        val oldAccount = state.dbAccount
        val releasedAccount = oldAccount.copy(gameId = null, loginInstant = null)
        Db.dbAccount.replaceOne(
            DbAccount::gameId,
            oldAccount.gameId,
            DbAccount::loginInstant,
            oldAccount.loginInstant,
            releasedAccount,
        )
        accountActor.close()
    }

    private suspend fun kickForeignOccupier(accountId: String, loaded: DbAccount?) {
        val account = loaded ?: Db.dbAccount.findOne(accountId) ?: return
        val oldGameId = account.gameId ?: return
        val selfGameId = NodeContext.selfNodeIdValue
        if (oldGameId != selfGameId) {
            val kickResult = Cluster.callGame(NodeId(oldGameId)) { stub ->
                stub.kickAccount(
                    GameKickAccountAsk.newBuilder()
                        .setAccountId(accountId)
                        .setReason(LogoutReason.LogoutOtherLogin)
                        .setMessage("账号在其他设备登录")
                        .build(),
                )
            }
            if (kickResult == null) {
                val loginAtMillis = account.loginInstant?.toEpochMilliseconds() ?: 0L
                val nowPhysical = System.currentTimeMillis()
                if (nowPhysical - loginAtMillis > GameConstants.ACCOUNT_STALE_OCCUPANCY_MS) {
                    val cleared = account.copy(gameId = null, loginInstant = null)
                    Db.dbAccount.replaceOne(
                        DbAccount::gameId,
                        account.gameId,
                        DbAccount::loginInstant,
                        account.loginInstant,
                        cleared,
                    )
                    logger.warn { "清理已失联 Game 节点过期占位: accountId=$accountId, oldGameId=$oldGameId" }
                }
            }
        }
    }

    private suspend fun buildDefaultSectorInfo(account: DbAccount): SectorInfo {
        val existingPlayer = Db.dbPlayer.findOne(account.playerId)
        return SectorInfo.newBuilder()
            .setSectorId(AccountConfigModule.defaultSectorId)
            .setSectorName(AccountConfigModule.defaultSectorName)
            .setStatus(1)
            .setHasRole(existingPlayer != null)
            .setRoleNickname(existingPlayer?.nickname ?: account.loginName)
            .build()
    }

    private fun alreadyLoginAnswer(): GameAccountLoginAnswer {
        return GameAccountLoginAnswer.newBuilder()
            .setOk(false)
            .setErrorCode(ErrorCode.LoginAlreadyLogin)
            .setMessage("账号已在其他节点登录，已触发互踢，请重新登录")
            .build()
    }
}
