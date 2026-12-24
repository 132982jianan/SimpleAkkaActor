package game.room.modules.actorHandler

import game.common.actor.ActorManagerService
import game.common.service.IActorHandler
import game.common.service.SingletonFactory
import game.room.modules.tictactoe.TicTacToeRoomService
import game.room.modules.tictactoe.actor.TicTacToeRoomActorId
import game.room.modules.tictactoe.actor.TicTacToeRoomActorState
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
 功能：TicTacToeRoomActor 的 Akka 邮箱 Protobuf 消息注册入口。
 */
class TicTacToeRoomActorHandler : IActorHandler {
    private val actorManagerService: ActorManagerService
        get() = SingletonFactory.getInst(ActorManagerService::class.java)

    private val ticTacToeRoomService: TicTacToeRoomService
        get() = SingletonFactory.getInst(TicTacToeRoomService::class.java)

    /*
     功能：向 ActorManagerService 注册井字棋房间 Actor 的全部 Protobuf 处理器。
     */
    override fun registerHandlers() {
        actorManagerService.serve<TicTacToeRoomActorId, TicTacToeRoomActorState> {
            // ****************** 非玩家请求 ******************

            // 功能：（Center.TicTacToeMatchActor -> Room.TicTacToeRoomActor）创建井字棋对局房间并下发开局快照
            protoSpawn<RoomTicTacToeCreateAsk, RoomTicTacToeCreateAnswer> { actor ->
                ticTacToeRoomService.handleRoomCreate(actor, this)
            }

            // 功能：（Game.PlayerActor -> Room.TicTacToeRoomActor）处理玩家落子操作
            protoRequest<RoomTicTacToeMoveAsk, RoomTicTacToeMoveAnswer> { actor ->
                ticTacToeRoomService.handleRoomMove(actor, this)
            }

            // 功能：（Game.PlayerActor -> Room.TicTacToeRoomActor）处理玩家认输操作
            protoRequest<RoomTicTacToeResignAsk, RoomTicTacToeResignAnswer> { actor ->
                ticTacToeRoomService.handleRoomResign(actor, this)
            }

            // 功能：（Game.PlayerActor -> Room.TicTacToeRoomActor）处理玩家发起求和
            protoRequest<RoomTicTacToeDrawOfferAsk, RoomTicTacToeDrawOfferAnswer> { actor ->
                ticTacToeRoomService.handleRoomOfferDraw(actor, this)
            }

            // 功能：（Game.PlayerActor -> Room.TicTacToeRoomActor）处理玩家回应求和
            protoRequest<RoomTicTacToeDrawRespondAsk, RoomTicTacToeDrawRespondAnswer> { actor ->
                ticTacToeRoomService.handleRoomRespondDraw(actor, this)
            }

            // 功能：（Game.PlayerActor -> Room.TicTacToeRoomActor）处理房间内聊天广播
            protoRequest<RoomTicTacToeChatAsk, RoomTicTacToeChatAnswer> { actor ->
                ticTacToeRoomService.handleRoomSendChat(actor, this)
            }

            // 功能：（Game.PlayerActor -> Room.TicTacToeRoomActor）同步玩家掉线状态
            protoRequest<RoomTicTacToeOfflineAsk, RoomTicTacToeOfflineAnswer> { actor ->
                ticTacToeRoomService.handleRoomPlayerOffline(actor, this)
            }

            // 功能：（Game.PlayerActor -> Room.TicTacToeRoomActor）同步玩家重连路由并下发全量棋盘快照
            protoRequest<RoomTicTacToeReconnectAsk, RoomTicTacToeReconnectAnswer> { actor ->
                ticTacToeRoomService.handleRoomPlayerReconnect(actor, this)
            }

            // 功能：（RoomStart.stop -> Room.TicTacToeRoomActor）停服清理进行中的房间
            protoRequest<RoomShutdownAsk, RoomShutdownAnswer> { actor ->
                ticTacToeRoomService.handleRoomShutdown(actor, this)
            }
        }
    }
}
