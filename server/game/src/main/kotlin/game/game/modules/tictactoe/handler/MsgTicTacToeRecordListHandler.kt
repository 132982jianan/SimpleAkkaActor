package game.game.modules.tictactoe.handler

import game.common.service.SingletonFactory
import game.game.clientMessage.handler.AbsPlayerRequestHandler
import game.game.modules.player.model.Player
import game.game.modules.tictactoe.TicTacToeService
import game.proto.TicTacToeRecordListReq

/*
 功能：处理客户端查询井字棋历史战绩请求（MsgTicTacToeRecordListReq）。
 */
class MsgTicTacToeRecordListHandler : AbsPlayerRequestHandler<Player, TicTacToeRecordListReq>() {
    private val ticTacToeService: TicTacToeService
        get() = SingletonFactory.getInst(TicTacToeService::class.java)

    override suspend fun handlePlayerRequest(owner: Player, request: TicTacToeRecordListReq) {
        ticTacToeService.handleRecordList(owner, request)
    }
}
