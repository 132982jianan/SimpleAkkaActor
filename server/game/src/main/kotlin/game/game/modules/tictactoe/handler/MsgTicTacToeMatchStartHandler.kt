package game.game.modules.tictactoe.handler

import game.common.service.SingletonFactory
import game.game.clientMessage.handler.AbsPlayerRequestHandler
import game.game.modules.player.actor.PlayerActor
import game.game.modules.tictactoe.TicTacToeService
import game.proto.TicTacToeMatchStartReq

/*
 功能：处理客户端开始井字棋匹配请求（MsgTicTacToeMatchStartReq）。
 */
class MsgTicTacToeMatchStartHandler : AbsPlayerRequestHandler<PlayerActor, TicTacToeMatchStartReq>() {
    private val ticTacToeService: TicTacToeService
        get() = SingletonFactory.getInst(TicTacToeService::class.java)

    override suspend fun handlePlayerRequest(playerActor: PlayerActor, request: TicTacToeMatchStartReq) {
        ticTacToeService.handleMatchStart(playerActor, request)
    }
}
