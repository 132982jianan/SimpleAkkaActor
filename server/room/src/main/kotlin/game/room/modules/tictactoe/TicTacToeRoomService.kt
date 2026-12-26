package game.room.modules.tictactoe

import game.common.actor.ActorManagerService
import game.common.service.IService
import game.common.service.SingletonFactory
import game.proto.ErrorCode
import game.room.modules.tictactoe.actor.TicTacToeRoomActor
import game.room.modules.tictactoe.actor.TicTacToeRoomActorId
import game.room.modules.tictactoe.manager.TicTacToeRoomManager
import game.rpc.proto.RoomShutdownAnswer
import game.rpc.proto.RoomShutdownAsk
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

/*
 功能：Room 节点井字棋领域唯一对外服务入口，负责将 gRPC 请求路由到对应 TicTacToeRoomActor 邮箱串行处理。
 */
class TicTacToeRoomService : IService {
    private val actorManagerService: ActorManagerService
        get() = SingletonFactory.getInst(ActorManagerService::class.java)

    private val ticTacToeRoomManager: TicTacToeRoomManager
        get() = SingletonFactory.getInst(TicTacToeRoomManager::class.java)

    /*
     功能：向目标 TicTacToeRoomActor 发起建房调用。
     */
    suspend fun callRoomCreate(ask: RoomTicTacToeCreateAsk): RoomTicTacToeCreateAnswer {
        return actorManagerService.callProto(TicTacToeRoomActorId(ask.roomId), ask)
            ?: RoomTicTacToeCreateAnswer.newBuilder().setOk(false).build()
    }

    /*
     功能：向目标 TicTacToeRoomActor 发起落子调用。
     */
    suspend fun callRoomMove(ask: RoomTicTacToeMoveAsk): RoomTicTacToeMoveAnswer {
        return actorManagerService.callProto(TicTacToeRoomActorId(ask.roomId), ask)
            ?: RoomTicTacToeMoveAnswer.newBuilder().setCode(ErrorCode.TicTacToeNotInRoom).build()
    }

    /*
     功能：向目标 TicTacToeRoomActor 发起认输调用。
     */
    suspend fun callRoomResign(ask: RoomTicTacToeResignAsk): RoomTicTacToeResignAnswer {
        return actorManagerService.callProto(TicTacToeRoomActorId(ask.roomId), ask)
            ?: RoomTicTacToeResignAnswer.newBuilder().setCode(ErrorCode.TicTacToeNotInRoom).build()
    }

    /*
     功能：向目标 TicTacToeRoomActor 发起求和调用。
     */
    suspend fun callRoomOfferDraw(ask: RoomTicTacToeDrawOfferAsk): RoomTicTacToeDrawOfferAnswer {
        return actorManagerService.callProto(TicTacToeRoomActorId(ask.roomId), ask)
            ?: RoomTicTacToeDrawOfferAnswer.newBuilder().setCode(ErrorCode.TicTacToeNotInRoom).build()
    }

    /*
     功能：向目标 TicTacToeRoomActor 发起回应求和调用。
     */
    suspend fun callRoomRespondDraw(ask: RoomTicTacToeDrawRespondAsk): RoomTicTacToeDrawRespondAnswer {
        return actorManagerService.callProto(TicTacToeRoomActorId(ask.roomId), ask)
            ?: RoomTicTacToeDrawRespondAnswer.newBuilder().setCode(ErrorCode.TicTacToeNotInRoom).build()
    }

    /*
     功能：向目标 TicTacToeRoomActor 发起房内聊天调用。
     */
    suspend fun callRoomSendChat(ask: RoomTicTacToeChatAsk): RoomTicTacToeChatAnswer {
        return actorManagerService.callProto(TicTacToeRoomActorId(ask.roomId), ask)
            ?: RoomTicTacToeChatAnswer.newBuilder().setCode(ErrorCode.ChatNotInRoom).build()
    }

    /*
     功能：向目标 TicTacToeRoomActor 发起玩家掉线通知调用。
     */
    suspend fun callRoomPlayerOffline(ask: RoomTicTacToeOfflineAsk): RoomTicTacToeOfflineAnswer {
        return actorManagerService.callProto(TicTacToeRoomActorId(ask.roomId), ask)
            ?: RoomTicTacToeOfflineAnswer.newBuilder().setOk(false).build()
    }

    /*
     功能：向目标 TicTacToeRoomActor 发起玩家重连恢复调用。
     */
    suspend fun callRoomPlayerReconnect(ask: RoomTicTacToeReconnectAsk): RoomTicTacToeReconnectAnswer {
        return actorManagerService.callProto(TicTacToeRoomActorId(ask.roomId), ask)
            ?: RoomTicTacToeReconnectAnswer.newBuilder().setOk(false).build()
    }

    /*
     功能：停服时广播关闭本节点全部井字棋房间 Akka Actor 并等待退出。
     */
    suspend fun callAllTicTacToeRoomActorShutdown() {
        actorManagerService.finalizeProto(
            TicTacToeRoomActorId::class,
            RoomShutdownAsk.newBuilder().setReason("RoomShutdown").build(),
        )
    }

    /*
     功能：邮箱内执行创建井字棋房间逻辑。
     */
    suspend fun handleRoomCreate(
        ticTacToeRoomActor: TicTacToeRoomActor,
        ask: RoomTicTacToeCreateAsk,
    ): RoomTicTacToeCreateAnswer {
        return ticTacToeRoomManager.handleRoomCreate(ticTacToeRoomActor, ask)
    }

    /*
     功能：邮箱内执行落子逻辑。
     */
    suspend fun handleRoomMove(
        ticTacToeRoomActor: TicTacToeRoomActor,
        ask: RoomTicTacToeMoveAsk,
    ): RoomTicTacToeMoveAnswer {
        return ticTacToeRoomManager.handleRoomMove(ticTacToeRoomActor, ask)
    }

    /*
     功能：邮箱内执行认输逻辑。
     */
    suspend fun handleRoomResign(
        ticTacToeRoomActor: TicTacToeRoomActor,
        ask: RoomTicTacToeResignAsk,
    ): RoomTicTacToeResignAnswer {
        return ticTacToeRoomManager.handleRoomResign(ticTacToeRoomActor, ask)
    }

    /*
     功能：邮箱内执行发起求和逻辑。
     */
    suspend fun handleRoomOfferDraw(
        ticTacToeRoomActor: TicTacToeRoomActor,
        ask: RoomTicTacToeDrawOfferAsk,
    ): RoomTicTacToeDrawOfferAnswer {
        return ticTacToeRoomManager.handleRoomOfferDraw(ticTacToeRoomActor, ask)
    }

    /*
     功能：邮箱内执行回应求和逻辑。
     */
    suspend fun handleRoomRespondDraw(
        ticTacToeRoomActor: TicTacToeRoomActor,
        ask: RoomTicTacToeDrawRespondAsk,
    ): RoomTicTacToeDrawRespondAnswer {
        return ticTacToeRoomManager.handleRoomRespondDraw(ticTacToeRoomActor, ask)
    }

    /*
     功能：邮箱内执行房内聊天逻辑。
     */
    suspend fun handleRoomSendChat(
        ticTacToeRoomActor: TicTacToeRoomActor,
        ask: RoomTicTacToeChatAsk,
    ): RoomTicTacToeChatAnswer {
        return ticTacToeRoomManager.handleRoomSendChat(ticTacToeRoomActor, ask)
    }

    /*
     功能：邮箱内执行玩家掉线处理逻辑。
     */
    suspend fun handleRoomPlayerOffline(
        ticTacToeRoomActor: TicTacToeRoomActor,
        ask: RoomTicTacToeOfflineAsk,
    ): RoomTicTacToeOfflineAnswer {
        return ticTacToeRoomManager.handleRoomPlayerOffline(ticTacToeRoomActor, ask)
    }

    /*
     功能：邮箱内执行玩家重连恢复逻辑。
     */
    suspend fun handleRoomPlayerReconnect(
        ticTacToeRoomActor: TicTacToeRoomActor,
        ask: RoomTicTacToeReconnectAsk,
    ): RoomTicTacToeReconnectAnswer {
        return ticTacToeRoomManager.handleRoomPlayerReconnect(ticTacToeRoomActor, ask)
    }

    /*
     功能：邮箱内执行停服清理逻辑。
     */
    suspend fun handleRoomShutdown(
        ticTacToeRoomActor: TicTacToeRoomActor,
        ask: RoomShutdownAsk,
    ): RoomShutdownAnswer {
        return ticTacToeRoomManager.handleRoomShutdown(ticTacToeRoomActor, ask)
    }
}
