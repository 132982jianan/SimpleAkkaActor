package game.game.modules.session.manager

import com.google.protobuf.ByteString
import com.google.protobuf.Message
import game.common.log.MsgLog
import game.common.proto.ClientMsgProtocol
import game.common.proto.ProtoHelper
import game.common.service.IService
import game.common.service.SingletonFactory
import game.common.time.GameClock
import game.game.clientMessage.registry.PlayerRequestRegistry
import game.game.modules.account.AccountService
import game.game.modules.session.actor.SessionActor
import game.proto.AccountFailPush
import game.proto.AccountLoginReq
import game.proto.AccountLogoutPush
import game.proto.ClientMsg
import game.proto.ErrorCode
import game.proto.GameTimeSyncPush
import game.proto.HeartBeatReq
import game.proto.HeartBeatResp
import game.proto.LoginType
import game.proto.LogoutReason
import game.proto.MsgId
import game.rpc.proto.AccountHeartbeatAsk
import game.rpc.proto.GameAccountLoginAsk
import game.rpc.proto.GameAccountLogoutAsk
import game.rpc.proto.GameClientMsgAsk
import game.rpc.proto.SessionClientMsgAnswer
import game.rpc.proto.SessionClientMsgAsk
import game.rpc.proto.SessionConnectedAnswer
import game.rpc.proto.SessionConnectedAsk
import game.rpc.proto.SessionDisconnectedAnswer
import game.rpc.proto.SessionDisconnectedAsk
import game.rpc.proto.SessionKickAnswer
import game.rpc.proto.SessionKickAsk
import game.rpc.proto.SessionPushAnswer
import game.rpc.proto.SessionPushAsk
import game.rpc.proto.SessionShutdownAnswer
import game.rpc.proto.SessionShutdownAsk
import game.rpc.proto.SessionSyncGameTimeAnswer
import game.rpc.proto.SessionSyncGameTimeAsk
import io.github.oshai.kotlinlogging.KotlinLogging

private val logger = KotlinLogging.logger {}

/*
 功能：客户端 WebSocket 会话管理器，负责会话收发、心跳、账号登录转发、顶号踢出与 GM 校时推送。
 */
class SessionManager : IService {
    private val playerRequestRegistry: PlayerRequestRegistry
        get() = SingletonFactory.getInst(PlayerRequestRegistry::class.java)

    private val accountService: AccountService
        get() = SingletonFactory.getInst(AccountService::class.java)

    /*
     功能：处理 Netty 加密握手完成后的会话初始化。
     */
    fun handleSessionConnected(actor: SessionActor, ask: SessionConnectedAsk): SessionConnectedAnswer {
        logger.debug { "客户端加密握手完成，SessionActor 就绪: sessionId=${actor.actorId.sessionId}" }
        return SessionConnectedAnswer.newBuilder().setOk(true).build()
    }

    /*
     功能：处理客户端上行消息，优先分发 Session 层 Handler，其余转发至已绑定的 AccountActor。
     */
    suspend fun handleSessionClientMsg(actor: SessionActor, ask: SessionClientMsgAsk): SessionClientMsgAnswer {
        val state = actor.state
        val sessionHandler = playerRequestRegistry.find<SessionActor>(ask.msgId)
        if (sessionHandler != null) {
            val dispatched = sessionHandler.dispatchPlayerRequest(
                owner = actor,
                body = ask.body,
                accountId = state.accountId,
            )
            if (!dispatched) {
                writeClientMsg(actor, ClientMsgProtocol.buildInvalidRequestReply(ask.msgId))
            }
            return SessionClientMsgAnswer.newBuilder().setOk(true).build()
        }

        val boundAccountId = state.accountId
        if (boundAccountId.isNullOrBlank()) {
            writeClientMsg(actor, ClientMsgProtocol.buildInvalidRequestReply(ask.msgId))
            return SessionClientMsgAnswer.newBuilder().setOk(false).build()
        }

        accountService.postAccountClientMsg(
            boundAccountId,
            GameClientMsgAsk.newBuilder()
                .setAccountId(boundAccountId)
                .setSessionId(actor.actorId.sessionId)
                .setMsgId(ask.msgId)
                .setBody(ask.body)
                .build(),
        )
        return SessionClientMsgAnswer.newBuilder().setOk(true).build()
    }

    /*
     功能：处理客户端心跳请求，回复服务端逻辑时间并驱动已登录账号的心跳检查。
     */
    fun handleHeartBeat(actor: SessionActor, request: HeartBeatReq) {
        val resp = HeartBeatResp.newBuilder()
            .setServerTime(GameClock.nowMillis())
            .build()
        writeMessage(actor, resp)

        val boundAccountId = actor.state.accountId
        if (!boundAccountId.isNullOrBlank()) {
            accountService.postAccountHeartbeat(
                boundAccountId,
                AccountHeartbeatAsk.newBuilder()
                    .setSessionId(actor.actorId.sessionId)
                    .build(),
            )
        }
    }

    /*
     功能：处理客户端账号登录请求，校验登录名后向 AccountActor 发起占位与互踢。
     */
    suspend fun handleAccountLogin(actor: SessionActor, request: AccountLoginReq) {
        val loginName = request.loginName.trim()
        if (loginName.isEmpty() || loginName.length > 32) {
            writeMessage(
                actor,
                AccountFailPush.newBuilder()
                    .setCode(ErrorCode.LoginNameInvalid)
                    .setMessage("登录名长度需在 1~32 个字符之间")
                    .build(),
            )
            return
        }
        val loginType = if (request.loginType == LoginType.LoginUnknown) {
            LoginType.LoginDebug
        } else {
            request.loginType
        }
        val accountId = "${loginType.name}_$loginName"

        val loginAnswer = accountService.callAccountLogin(
            GameAccountLoginAsk.newBuilder()
                .setAccountId(accountId)
                .setLoginName(loginName)
                .setSessionId(actor.actorId.sessionId)
                .build(),
        )
        if (loginAnswer.ok) {
            actor.state.accountId = accountId
        } else {
            writeMessage(
                actor,
                AccountFailPush.newBuilder()
                    .setCode(loginAnswer.errorCode)
                    .setMessage(loginAnswer.message)
                    .build(),
            )
        }
    }

    /*
     功能：处理向客户端连接写入业务下行 Protobuf 的内部投递。
     */
    fun handleSessionPush(actor: SessionActor, ask: SessionPushAsk): SessionPushAnswer {
        if (!actor.hasState() || !actor.state.channel.isActive) {
            return SessionPushAnswer.newBuilder().setOk(false).build()
        }
        writeRaw(actor, ask.msgId, ask.body, ask.accountId.ifBlank { actor.state.accountId }, ask.playerId)
        return SessionPushAnswer.newBuilder().setOk(true).build()
    }

    /*
     功能：处理 GM 调时后向客户端推送最新逻辑时钟。
     */
    fun handleSessionSyncGameTime(actor: SessionActor, ask: SessionSyncGameTimeAsk): SessionSyncGameTimeAnswer {
        if (actor.hasState() && actor.state.channel.isActive) {
            writeMessage(
                actor,
                GameTimeSyncPush.newBuilder()
                    .setServerTime(GameClock.nowMillis())
                    .build(),
            )
        }
        return SessionSyncGameTimeAnswer.newBuilder().setOk(true).build()
    }

    /*
     功能：踢出指定客户端会话，先下发 AccountLogoutPush 再关闭 Netty 连接并结束 SessionActor。
     */
    fun handleSessionKick(actor: SessionActor, ask: SessionKickAsk): SessionKickAnswer {
        if (actor.hasState() && actor.state.channel.isActive) {
            writeMessage(
                actor,
                AccountLogoutPush.newBuilder()
                    .setReason(ask.reason)
                    .setMessage(ask.message)
                    .build(),
            )
            actor.state.channel.close()
        }
        actor.state.accountId = null
        actor.close()
        return SessionKickAnswer.newBuilder().setOk(true).build()
    }

    /*
     功能：处理客户端连接断开事件，通知已绑定 AccountActor 清理会话与玩家存盘。
     */
    fun handleSessionDisconnected(actor: SessionActor, ask: SessionDisconnectedAsk): SessionDisconnectedAnswer {
        if (actor.hasState()) {
            val boundAccountId = actor.state.accountId
            actor.state.accountId = null
            if (!boundAccountId.isNullOrBlank()) {
                accountService.postAccountLogout(
                    boundAccountId,
                    GameAccountLogoutAsk.newBuilder()
                        .setAccountId(boundAccountId)
                        .setSessionId(actor.actorId.sessionId)
                        .setReason(LogoutReason.LogoutNormal)
                        .build(),
                )
            }
        }
        actor.close()
        return SessionDisconnectedAnswer.newBuilder().setOk(true).build()
    }

    /*
     功能：Game 节点停服时通知客户端停服维护并关闭连接。
     */
    fun handleSessionShutdown(actor: SessionActor, ask: SessionShutdownAsk): SessionShutdownAnswer {
        if (actor.hasState() && actor.state.channel.isActive) {
            writeMessage(
                actor,
                AccountLogoutPush.newBuilder()
                    .setReason(LogoutReason.LogoutServerShutdown)
                    .setMessage("服务器维护关闭")
                    .build(),
            )
            actor.state.channel.close()
        }
        actor.close()
        return SessionShutdownAnswer.newBuilder().setOk(true).build()
    }

    private fun writeMessage(actor: SessionActor, message: Message) {
        val msgId = ClientMsgProtocol.resolveOutboundMsgId(message)
        MsgLog.logClientSend(actor.state.accountId, null, msgId, message)
        writeClientMsg(actor, ProtoHelper.wrap(message))
    }

    private fun writeRaw(actor: SessionActor, msgId: MsgId, body: ByteString, accountId: String?, playerId: Long) {
        MsgLog.logClientSendBytes(accountId, playerId.takeIf { it > 0L }, msgId, body)
        val packet = ClientMsg.newBuilder()
            .setMsgId(msgId)
            .setBody(body)
            .build()
        writeClientMsg(actor, packet)
    }

    private fun writeClientMsg(actor: SessionActor, clientMsg: ClientMsg) {
        val channel = actor.state.channel
        if (channel.isActive) {
            channel.writeAndFlush(clientMsg)
        }
    }
}
