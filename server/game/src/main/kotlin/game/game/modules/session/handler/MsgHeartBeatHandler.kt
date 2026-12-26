package game.game.modules.session.handler

import game.common.service.SingletonFactory
import game.game.clientMessage.handler.AbsPlayerRequestHandler
import game.game.modules.session.SessionService
import game.game.modules.session.actor.SessionActor
import game.proto.HeartBeatReq

/*
 功能：处理客户端心跳保活请求（MsgHeartBeatReq）。
 */
class MsgHeartBeatHandler : AbsPlayerRequestHandler<SessionActor, HeartBeatReq>() {
    private val sessionService: SessionService
        get() = SingletonFactory.getInst(SessionService::class.java)

    override suspend fun handlePlayerRequest(sessionActor: SessionActor, request: HeartBeatReq) {
        sessionService.handleHeartBeat(sessionActor, request)
    }
}
