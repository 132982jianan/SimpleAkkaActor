package game.game.modules.account.handler

import game.common.service.SingletonFactory
import game.game.clientMessage.handler.AbsPlayerRequestHandler
import game.game.modules.account.AccountService
import game.game.modules.account.actor.AccountActor
import game.proto.SectorListReq

/*
 功能：处理客户端获取区服列表请求（MsgSectorListReq）。
 */
class MsgSectorListHandler : AbsPlayerRequestHandler<AccountActor, SectorListReq>() {
    private val accountService: AccountService
        get() = SingletonFactory.getInst(AccountService::class.java)

    override suspend fun handlePlayerRequest(accountActor: AccountActor, request: SectorListReq) {
        accountService.handleSectorList(accountActor, request)
    }
}
