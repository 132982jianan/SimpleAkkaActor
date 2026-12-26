package game.game.modules.account.handler

import game.common.service.SingletonFactory
import game.game.clientMessage.handler.AbsPlayerRequestHandler
import game.game.modules.account.AccountService
import game.game.modules.account.actor.AccountActor
import game.proto.PlayerLoginReq

/*
 功能：处理客户端选服进入游戏请求（MsgPlayerLoginReq）。
 */
class MsgPlayerLoginHandler : AbsPlayerRequestHandler<AccountActor, PlayerLoginReq>() {
    private val accountService: AccountService
        get() = SingletonFactory.getInst(AccountService::class.java)

    override suspend fun handlePlayerRequest(accountActor: AccountActor, request: PlayerLoginReq) {
        accountService.handlePlayerLogin(accountActor, request)
    }
}
