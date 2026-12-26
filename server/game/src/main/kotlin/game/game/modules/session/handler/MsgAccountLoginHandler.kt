package game.game.modules.session.handler

import game.common.service.SingletonFactory
import game.game.clientMessage.handler.AbsPlayerRequestHandler
import game.game.modules.session.SessionService
import game.game.modules.session.actor.SessionActor
import game.proto.AccountLoginReq

/*
 功能：处理客户端账号登录请求（MsgAccountLoginReq）。
 */
class MsgAccountLoginHandler : AbsPlayerRequestHandler<SessionActor, AccountLoginReq>() {
    private val sessionService: SessionService
        get() = SingletonFactory.getInst(SessionService::class.java)

    override suspend fun handlePlayerRequest(sessionActor: SessionActor, request: AccountLoginReq) {
        sessionService.handleAccountLogin(sessionActor, request)
    }
}
