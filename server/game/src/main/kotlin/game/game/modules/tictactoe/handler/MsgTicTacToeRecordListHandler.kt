package game.game.modules.tictactoe.handler

import game.common.service.SingletonFactory
import game.game.clientMessage.handler.AbsPlayerRequestHandler
import game.game.modules.player.actor.PlayerActor
import game.game.modules.tictactoe.TicTacToeService
import game.proto.TicTacToeRecordListReq

/*
 功能：处理客户端查询井字棋历史战绩请求（MsgTicTacToeRecordListReq）。
 */
class MsgTicTacToeRecordListHandler : AbsPlayerRequestHandler<PlayerActor, TicTacToeRecordListReq>() {
    private val ticTacToeService: TicTacToeService
        get() = SingletonFactory.getInst(TicTacToeService::class.java)

    override suspend fun handlePlayerRequest(playerActor: PlayerActor, request: TicTacToeRecordListReq) {
        ticTacToeService.handleRecordList(playerActor, request)
    }
}
