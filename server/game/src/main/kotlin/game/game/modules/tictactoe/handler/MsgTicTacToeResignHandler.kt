package game.game.modules.tictactoe.handler

import game.common.service.SingletonFactory
import game.game.clientMessage.handler.AbsPlayerRequestHandler
import game.game.modules.player.actor.PlayerActor
import game.game.modules.tictactoe.TicTacToeService
import game.proto.TicTacToeResignReq

/*
 功能：处理客户端井字棋认输请求（MsgTicTacToeResignReq）。
 */
class MsgTicTacToeResignHandler : AbsPlayerRequestHandler<PlayerActor, TicTacToeResignReq>() {
    private val ticTacToeService: TicTacToeService
        get() = SingletonFactory.getInst(TicTacToeService::class.java)

    override suspend fun handlePlayerRequest(playerActor: PlayerActor, request: TicTacToeResignReq) {
        ticTacToeService.handleResign(playerActor, request)
    }
}
