package game.room.rpc

import game.common.service.IService
import game.common.service.SingletonFactory
import game.room.modules.tictactoe.TicTacToeRoomService
import game.rpc.proto.RoomTicTacToeChatAnswer
import game.rpc.proto.RoomTicTacToeChatAsk
import game.rpc.proto.RoomTicTacToeCreateAnswer
import game.rpc.proto.RoomTicTacToeCreateAsk
import game.rpc.proto.RoomTicTacToeDrawOfferAnswer
import game.rpc.proto.RoomTicTacToeDrawOfferAsk
import game.rpc.proto.RoomTicTacToeDrawRespondAnswer
import game.rpc.proto.RoomTicTacToeDrawRespondAsk
import game.rpc.proto.RoomTicTacToeMoveAnswer
import game.rpc.proto.RoomTicTacToeMoveAsk
import game.rpc.proto.RoomTicTacToeOfflineAnswer
import game.rpc.proto.RoomTicTacToeOfflineAsk
import game.rpc.proto.RoomTicTacToeReconnectAnswer
import game.rpc.proto.RoomTicTacToeReconnectAsk
import game.rpc.proto.RoomTicTacToeResignAnswer
import game.rpc.proto.RoomTicTacToeResignAsk
import game.rpc.proto.TicTacToeRoomRpcServiceGrpcKt

/*
 功能：Room 节点井字棋对局 gRPC 服务实现，零 Bean 转换直接透传 Protobuf 至 TicTacToeRoomService。
 */
class TicTacToeRoomRpcImpl : TicTacToeRoomRpcServiceGrpcKt.TicTacToeRoomRpcServiceCoroutineImplBase(), IService {
    private val ticTacToeRoomService: TicTacToeRoomService
        get() = SingletonFactory.getInst(TicTacToeRoomService::class.java)

    /*
     功能：处理创建井字棋房间的 gRPC 调用。
     */
    override suspend fun createRoom(request: RoomTicTacToeCreateAsk): RoomTicTacToeCreateAnswer {
        return ticTacToeRoomService.callRoomCreate(request)
    }

    /*
     功能：处理玩家落子的 gRPC 调用。
     */
    override suspend fun move(request: RoomTicTacToeMoveAsk): RoomTicTacToeMoveAnswer {
        return ticTacToeRoomService.callRoomMove(request)
    }

    /*
     功能：处理玩家认输的 gRPC 调用。
     */
    override suspend fun resign(request: RoomTicTacToeResignAsk): RoomTicTacToeResignAnswer {
        return ticTacToeRoomService.callRoomResign(request)
    }

    /*
     功能：处理玩家发起求和的 gRPC 调用。
     */
    override suspend fun offerDraw(request: RoomTicTacToeDrawOfferAsk): RoomTicTacToeDrawOfferAnswer {
        return ticTacToeRoomService.callRoomOfferDraw(request)
    }

    /*
     功能：处理玩家回应求和的 gRPC 调用。
     */
    override suspend fun respondDraw(request: RoomTicTacToeDrawRespondAsk): RoomTicTacToeDrawRespondAnswer {
        return ticTacToeRoomService.callRoomRespondDraw(request)
    }

    /*
     功能：处理房间聊天的 gRPC 调用。
     */
    override suspend fun sendRoomChat(request: RoomTicTacToeChatAsk): RoomTicTacToeChatAnswer {
        return ticTacToeRoomService.callRoomSendChat(request)
    }

    /*
     功能：处理玩家掉线通知的 gRPC 调用。
     */
    override suspend fun playerOffline(request: RoomTicTacToeOfflineAsk): RoomTicTacToeOfflineAnswer {
        return ticTacToeRoomService.callRoomPlayerOffline(request)
    }

    /*
     功能：处理玩家重连恢复的 gRPC 调用。
     */
    override suspend fun playerReconnect(request: RoomTicTacToeReconnectAsk): RoomTicTacToeReconnectAnswer {
        return ticTacToeRoomService.callRoomPlayerReconnect(request)
    }
}
