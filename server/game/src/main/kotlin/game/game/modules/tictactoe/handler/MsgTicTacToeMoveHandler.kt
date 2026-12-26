package game.game.modules.tictactoe.handler

import game.common.service.SingletonFactory
import game.game.clientMessage.handler.AbsPlayerRequestHandler
import game.game.modules.player.actor.PlayerActor
import game.game.modules.tictactoe.TicTacToeService
import game.proto.TicTacToeMoveReq

/*
 功能：处理客户端井字棋落子请求（MsgTicTacToeMoveReq）。
 */
class MsgTicTacToeMoveHandler : AbsPlayerRequestHandler<PlayerActor, TicTacToeMoveReq>() {
    private val ticTacToeService: TicTacToeService
        get() = SingletonFactory.getInst(TicTacToeService::class.java)

    override suspend fun handlePlayerRequest(playerActor: PlayerActor, request: TicTacToeMoveReq) {
        ticTacToeService.handleMove(playerActor, request)
    }
}
