package game.center.rpc

import game.center.modules.chat.ChatService
import game.center.modules.online.OnlineService
import game.center.modules.tictactoematch.TicTacToeMatchService
import game.center.modules.tictactoeroommgr.TicTacToeRoomMgrService
import game.common.service.IService
import game.common.service.SingletonFactory
import game.rpc.proto.CenterPlayerOfflineAnswer
import game.rpc.proto.CenterPlayerOfflineAsk
import game.rpc.proto.CenterPlayerOnlineAnswer
import game.rpc.proto.CenterPlayerOnlineAsk
import game.rpc.proto.CenterQueryTicTacToeRoomAnswer
import game.rpc.proto.CenterQueryTicTacToeRoomAsk
import game.rpc.proto.CenterQueryWorldChatHistoryAnswer
import game.rpc.proto.CenterQueryWorldChatHistoryAsk
import game.rpc.proto.CenterRemoveTicTacToeRoomAnswer
import game.rpc.proto.CenterRemoveTicTacToeRoomAsk
import game.rpc.proto.CenterRpcServiceGrpcKt
import game.rpc.proto.CenterSendWorldChatAnswer
import game.rpc.proto.CenterSendWorldChatAsk
import game.rpc.proto.CenterTicTacToeMatchCancelAnswer
import game.rpc.proto.CenterTicTacToeMatchCancelAsk
import game.rpc.proto.CenterTicTacToeMatchStartAnswer
import game.rpc.proto.CenterTicTacToeMatchStartAsk

/*
 功能：Center 中心服 gRPC 服务实现，零 Bean 转换直接透传 Protobuf 至对应领域 Service。
 */
class CenterRpcImpl : CenterRpcServiceGrpcKt.CenterRpcServiceCoroutineImplBase(), IService {
    private val onlineService: OnlineService
        get() = SingletonFactory.getInst(OnlineService::class.java)

    private val ticTacToeMatchService: TicTacToeMatchService
        get() = SingletonFactory.getInst(TicTacToeMatchService::class.java)

    private val ticTacToeRoomMgrService: TicTacToeRoomMgrService
        get() = SingletonFactory.getInst(TicTacToeRoomMgrService::class.java)

    private val chatService: ChatService
        get() = SingletonFactory.getInst(ChatService::class.java)

    /*
     功能：处理玩家上线登记的 gRPC 调用。
     */
    override suspend fun playerOnline(request: CenterPlayerOnlineAsk): CenterPlayerOnlineAnswer {
        return onlineService.callPlayerOnline(request)
    }

    /*
     功能：处理玩家下线注销的 gRPC 调用。
     */
    override suspend fun playerOffline(request: CenterPlayerOfflineAsk): CenterPlayerOfflineAnswer {
        return onlineService.callPlayerOffline(request)
    }

    /*
     功能：处理井字棋加入匹配队列的 gRPC 调用。
     */
    override suspend fun ticTacToeMatchStart(request: CenterTicTacToeMatchStartAsk): CenterTicTacToeMatchStartAnswer {
        return ticTacToeMatchService.callMatchStart(request)
    }

    /*
     功能：处理井字棋取消匹配的 gRPC 调用。
     */
    override suspend fun ticTacToeMatchCancel(request: CenterTicTacToeMatchCancelAsk): CenterTicTacToeMatchCancelAnswer {
        return ticTacToeMatchService.callMatchCancel(request)
    }

    /*
     功能：处理查询玩家未结束井字棋房间路由的 gRPC 调用。
     */
    override suspend fun queryTicTacToeRoom(request: CenterQueryTicTacToeRoomAsk): CenterQueryTicTacToeRoomAnswer {
        return ticTacToeRoomMgrService.callQueryRoom(request)
    }

    /*
     功能：处理清理已结束井字棋房间路由的 gRPC 调用。
     */
    override suspend fun removeTicTacToeRoom(request: CenterRemoveTicTacToeRoomAsk): CenterRemoveTicTacToeRoomAnswer {
        return ticTacToeRoomMgrService.callRemoveRoom(request)
    }

    /*
     功能：处理发送世界聊天的 gRPC 调用。
     */
    override suspend fun sendWorldChat(request: CenterSendWorldChatAsk): CenterSendWorldChatAnswer {
        return chatService.callSendWorldChat(request)
    }

    /*
     功能：处理查询世界聊天历史的 gRPC 调用。
     */
    override suspend fun queryWorldChatHistory(request: CenterQueryWorldChatHistoryAsk): CenterQueryWorldChatHistoryAnswer {
        return chatService.callQueryWorldChatHistory(request)
    }
}
