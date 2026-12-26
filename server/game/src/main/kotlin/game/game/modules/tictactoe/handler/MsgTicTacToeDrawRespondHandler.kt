package game.game.modules.tictactoe.handler

import game.common.service.SingletonFactory
import game.game.clientMessage.handler.AbsPlayerRequestHandler
import game.game.modules.player.actor.PlayerActor
import game.game.modules.tictactoe.TicTacToeService
import game.proto.TicTacToeDrawRespondReq

/*
 功能：处理客户端井字棋回应求和请求（MsgTicTacToeDrawRespondReq）。
 */
class MsgTicTacToeDrawRespondHandler : AbsPlayerRequestHandler<PlayerActor, TicTacToeDrawRespondReq>() {
    private val ticTacToeService: TicTacToeService
        get() = SingletonFactory.getInst(TicTacToeService::class.java)

    override suspend fun handlePlayerRequest(playerActor: PlayerActor, request: TicTacToeDrawRespondReq) {
        ticTacToeService.handleDrawRespond(playerActor, request)
    }
}
