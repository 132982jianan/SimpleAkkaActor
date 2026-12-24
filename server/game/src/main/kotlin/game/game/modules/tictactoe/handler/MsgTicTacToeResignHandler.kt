package game.game.modules.tictactoe.handler

import game.common.service.SingletonFactory
import game.game.clientMessage.handler.AbsPlayerRequestHandler
import game.game.modules.player.model.Player
import game.game.modules.tictactoe.TicTacToeService
import game.proto.TicTacToeResignReq

/*
 功能：处理客户端井字棋认输请求（MsgTicTacToeResignReq）。
 */
class MsgTicTacToeResignHandler : AbsPlayerRequestHandler<Player, TicTacToeResignReq>() {
    private val ticTacToeService: TicTacToeService
        get() = SingletonFactory.getInst(TicTacToeService::class.java)

    override suspend fun handlePlayerRequest(owner: Player, request: TicTacToeResignReq) {
        ticTacToeService.handleResign(owner, request)
    }
}
