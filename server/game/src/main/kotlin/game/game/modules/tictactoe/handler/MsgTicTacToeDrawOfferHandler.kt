package game.game.modules.tictactoe.handler

import game.common.service.SingletonFactory
import game.game.clientMessage.handler.AbsPlayerRequestHandler
import game.game.modules.player.actor.PlayerActor
import game.game.modules.tictactoe.TicTacToeService
import game.proto.TicTacToeDrawOfferReq

/*
 功能：处理客户端井字棋发起求和请求（MsgTicTacToeDrawOfferReq）。
 */
class MsgTicTacToeDrawOfferHandler : AbsPlayerRequestHandler<PlayerActor, TicTacToeDrawOfferReq>() {
    private val ticTacToeService: TicTacToeService
        get() = SingletonFactory.getInst(TicTacToeService::class.java)

    override suspend fun handlePlayerRequest(playerActor: PlayerActor, request: TicTacToeDrawOfferReq) {
        ticTacToeService.handleDrawOffer(playerActor, request)
    }
}
