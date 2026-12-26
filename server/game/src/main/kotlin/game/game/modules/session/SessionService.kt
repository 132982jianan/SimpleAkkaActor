package game.game.modules.session

import com.google.protobuf.ByteString
import com.google.protobuf.Message
import game.common.actor.ActorManagerService
import game.common.proto.ClientMsgProtocol
import game.common.service.IService
import game.common.service.SingletonFactory
import game.common.time.GameClock
import game.common.time.IGameTimeListener
import game.game.modules.session.actor.SessionActor
import game.game.modules.session.actor.SessionActorId
import game.game.modules.session.actor.SessionActorState
import game.game.modules.session.manager.SessionManager
import game.proto.AccountLoginReq
import game.proto.HeartBeatReq
import game.proto.LogoutReason
import game.proto.MsgId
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
import io.netty.channel.Channel

/*
 功能：Game 客户端会话领域唯一对外服务入口，管理 SessionActor 生命周期与下行消息推送。
 */
class SessionService : IService, IGameTimeListener {
    private val actorManagerService: ActorManagerService
        get() = SingletonFactory.getInst(ActorManagerService::class.java)

    private val sessionManager: SessionManager
        get() = SingletonFactory.getInst(SessionManager::class.java)

    /*
     功能：分布式逻辑时钟变更时向本节点所有在线会话广播校时推送。
     */
    override fun onGameTimeApplied() {
        actorManagerService.broadcastProto(
            SessionActorId::class,
            SessionSyncGameTimeAsk.getDefaultInstance(),
        )
    }

    /*
     功能：Netty 加密握手完成时创建 SessionActor（本地注入 Channel 状态）并投递 SessionConnectedAsk。
     */
    fun postSessionActorConnected(sessionId: Long, channel: Channel) {
        actorManagerService.postProto(
            actorId = SessionActorId(sessionId),
            proto = SessionConnectedAsk.getDefaultInstance(),
            initialState = SessionActorState(channel),
        )
    }

    /*
     功能：向 SessionActor 投递客户端上行业务请求。
     */
    fun postSessionActorClientMsg(sessionId: Long, ask: SessionClientMsgAsk) {
        actorManagerService.postProto(SessionActorId(sessionId), ask)
    }

    /*
     功能：向 SessionActor 投递连接断开事件。
     */
    fun postSessionActorDisconnected(sessionId: Long, reason: String = "channelInactive") {
        actorManagerService.postProto(
            SessionActorId(sessionId),
            SessionDisconnectedAsk.newBuilder().setReason(reason).build(),
        )
    }

    /*
     功能：向指定会话推送结构化客户端下行消息（Resp / Push）。
     */
    fun postSendMessage(sessionId: Long, message: Message, accountId: String = "", playerId: Long = 0L) {
        val msgId = ClientMsgProtocol.resolveOutboundMsgId(message)
        postSendRaw(sessionId, msgId, message.toByteString(), accountId, playerId)
    }

    /*
     功能：向指定会话推送已编码的客户端下行字节包。
     */
    fun postSendRaw(sessionId: Long, msgId: MsgId, body: ByteString, accountId: String = "", playerId: Long = 0L) {
        actorManagerService.postProto(
            SessionActorId(sessionId),
            SessionPushAsk.newBuilder()
                .setSessionId(sessionId)
                .setMsgId(msgId)
                .setBody(body)
                .setAccountId(accountId)
                .setPlayerId(playerId)
                .build(),
        )
    }

    /*
     功能：踢出指定客户端会话。
     */
    fun postSessionKick(sessionId: Long, reason: LogoutReason, message: String) {
        actorManagerService.postProto(
            SessionActorId(sessionId),
            SessionKickAsk.newBuilder()
                .setSessionId(sessionId)
                .setReason(reason)
                .setMessage(message)
                .build(),
        )
    }

    /*
     功能：停服时广播关闭本节点全部 SessionActor 并等待退出。
     */
    suspend fun callAllSessionActorShutdown() {
        actorManagerService.finalizeProto(
            SessionActorId::class,
            SessionShutdownAsk.newBuilder().setReason("GameShutdown").build(),
        )
    }

    /*
     功能：邮箱内处理会话连接建立。
     */
    fun handleSessionConnected(sessionActor: SessionActor, ask: SessionConnectedAsk): SessionConnectedAnswer {
        return sessionManager.handleSessionConnected(sessionActor, ask)
    }

    /*
     功能：邮箱内处理客户端上行消息路由。
     */
    suspend fun handleSessionClientMsg(sessionActor: SessionActor, ask: SessionClientMsgAsk): SessionClientMsgAnswer {
        return sessionManager.handleSessionClientMsg(sessionActor, ask)
    }

    /*
     功能：邮箱内处理客户端心跳请求。
     */
    fun handleHeartBeat(sessionActor: SessionActor, request: HeartBeatReq) {
        sessionManager.handleHeartBeat(sessionActor, request)
    }

    /*
     功能：邮箱内处理客户端账号登录请求。
     */
    suspend fun handleAccountLogin(sessionActor: SessionActor, request: AccountLoginReq) {
        sessionManager.handleAccountLogin(sessionActor, request)
    }

    /*
     功能：邮箱内处理向客户端推送下行消息。
     */
    fun handleSessionPush(sessionActor: SessionActor, ask: SessionPushAsk): SessionPushAnswer {
        return sessionManager.handleSessionPush(sessionActor, ask)
    }

    /*
     功能：邮箱内处理向客户端同步逻辑时钟。
     */
    fun handleSessionSyncGameTime(sessionActor: SessionActor, ask: SessionSyncGameTimeAsk): SessionSyncGameTimeAnswer {
        return sessionManager.handleSessionSyncGameTime(sessionActor, ask)
    }

    /*
     功能：邮箱内处理会话踢出。
     */
    fun handleSessionKick(sessionActor: SessionActor, ask: SessionKickAsk): SessionKickAnswer {
        return sessionManager.handleSessionKick(sessionActor, ask)
    }

    /*
     功能：邮箱内处理连接断开清理。
     */
    fun handleSessionDisconnected(sessionActor: SessionActor, ask: SessionDisconnectedAsk): SessionDisconnectedAnswer {
        return sessionManager.handleSessionDisconnected(sessionActor, ask)
    }

    /*
     功能：邮箱内处理停服关闭会话。
     */
    fun handleSessionShutdown(sessionActor: SessionActor, ask: SessionShutdownAsk): SessionShutdownAnswer {
        return sessionManager.handleSessionShutdown(sessionActor, ask)
    }
}
