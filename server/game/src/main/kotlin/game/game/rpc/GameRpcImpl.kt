package game.game.rpc

import game.common.service.IService
import game.common.service.SingletonFactory
import game.game.modules.account.AccountService
import game.game.modules.player.PlayerService
import game.game.modules.tictactoe.TicTacToeService
import game.rpc.proto.GameBroadcastAnswer
import game.rpc.proto.GameBroadcastAsk
import game.rpc.proto.GameKickAccountAnswer
import game.rpc.proto.GameKickAccountAsk
import game.rpc.proto.GamePushPlayerAnswer
import game.rpc.proto.GamePushPlayerAsk
import game.rpc.proto.GameRpcServiceGrpcKt
import game.rpc.proto.GameTicTacToeMatchSuccessAnswer
import game.rpc.proto.GameTicTacToeMatchSuccessAsk
import game.rpc.proto.GameTicTacToeSettleAnswer
import game.rpc.proto.GameTicTacToeSettleAsk

/*
 功能：Game 节点内部 gRPC 服务实现，零 Bean 转换直接透传 Protobuf 至对应领域 Service。
 */
class GameRpcImpl : GameRpcServiceGrpcKt.GameRpcServiceCoroutineImplBase(), IService {
    private val accountService: AccountService
        get() = SingletonFactory.getInst(AccountService::class.java)

    private val playerService: PlayerService
        get() = SingletonFactory.getInst(PlayerService::class.java)

    private val ticTacToeService: TicTacToeService
        get() = SingletonFactory.getInst(TicTacToeService::class.java)

    /*
     功能：处理跨 Game 互踢旧账号占位的 gRPC 调用。
     */
    override suspend fun kickAccount(request: GameKickAccountAsk): GameKickAccountAnswer {
        return accountService.callKickAccount(request)
    }

    /*
     功能：处理 Center/Room 向指定在线玩家推送客户端下行包的 gRPC 调用。
     */
    override suspend fun pushToPlayer(request: GamePushPlayerAsk): GamePushPlayerAnswer {
        return playerService.callPushToPlayer(request)
    }

    /*
     功能：处理 Center 向本 Game 全部在线玩家广播下行包的 gRPC 调用。
     */
    override suspend fun broadcastOnline(request: GameBroadcastAsk): GameBroadcastAnswer {
        return playerService.broadcastOnline(request)
    }

    /*
     功能：处理 Center 通知玩家井字棋匹配成功的 gRPC 调用。
     */
    override suspend fun notifyTicTacToeMatchSuccess(
        request: GameTicTacToeMatchSuccessAsk,
    ): GameTicTacToeMatchSuccessAnswer {
        return ticTacToeService.callNotifyMatchSuccess(request)
    }

    /*
     功能：处理 Room 通知玩家井字棋终局结算的 gRPC 调用。
     */
    override suspend fun notifyTicTacToeSettle(request: GameTicTacToeSettleAsk): GameTicTacToeSettleAnswer {
        return ticTacToeService.callNotifySettle(request)
    }
}
