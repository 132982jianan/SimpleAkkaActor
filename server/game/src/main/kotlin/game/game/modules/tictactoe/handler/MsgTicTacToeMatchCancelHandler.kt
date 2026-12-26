package game.game.modules.tictactoe.handler

import game.common.service.SingletonFactory
import game.game.clientMessage.handler.AbsPlayerRequestHandler
import game.game.modules.player.actor.PlayerActor
import game.game.modules.tictactoe.TicTacToeService
import game.proto.TicTacToeMatchCancelReq

/*
 功能：处理客户端取消井字棋匹配请求（MsgTicTacToeMatchCancelReq）。
 */
class MsgTicTacToeMatchCancelHandler : AbsPlayerRequestHandler<PlayerActor, TicTacToeMatchCancelReq>() {
    private val ticTacToeService: TicTacToeService
        get() = SingletonFactory.getInst(TicTacToeService::class.java)

    override suspend fun handlePlayerRequest(playerActor: PlayerActor, request: TicTacToeMatchCancelReq) {
        ticTacToeService.handleMatchCancel(playerActor, request)
    }
}
