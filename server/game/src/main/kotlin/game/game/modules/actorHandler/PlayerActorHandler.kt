package game.game.modules.actorHandler

import game.common.actor.ActorManagerService
import game.common.service.IActorHandler
import game.common.service.SingletonFactory
import game.game.modules.player.PlayerService
import game.game.modules.player.actor.PlayerActorId
import game.game.modules.player.actor.PlayerActorState
import game.game.modules.tictactoe.TicTacToeService
import game.rpc.proto.GameBroadcastAnswer
import game.rpc.proto.GameBroadcastAsk
import game.rpc.proto.GamePushPlayerAnswer
import game.rpc.proto.GamePushPlayerAsk
import game.rpc.proto.GameTicTacToeMatchSuccessAnswer
import game.rpc.proto.GameTicTacToeMatchSuccessAsk
import game.rpc.proto.GameTicTacToeSettleAnswer
import game.rpc.proto.GameTicTacToeSettleAsk
import game.rpc.proto.PlayerCheckDayAnswer
import game.rpc.proto.PlayerCheckDayAsk
import game.rpc.proto.PlayerClientMsgAnswer
import game.rpc.proto.PlayerClientMsgAsk
import game.rpc.proto.PlayerHeartbeatAnswer
import game.rpc.proto.PlayerHeartbeatAsk
import game.rpc.proto.PlayerLoginAnswer
import game.rpc.proto.PlayerLoginAsk
import game.rpc.proto.PlayerLogoutAnswer
import game.rpc.proto.PlayerLogoutAsk
import game.rpc.proto.PlayerShutdownAnswer
import game.rpc.proto.PlayerShutdownAsk

/*
 功能：PlayerActor 的 Akka 邮箱 Protobuf 消息注册入口。
 */
class PlayerActorHandler : IActorHandler {
    private val actorManagerService: ActorManagerService
        get() = SingletonFactory.getInst(ActorManagerService::class.java)

    private val playerService: PlayerService
        get() = SingletonFactory.getInst(PlayerService::class.java)

    private val ticTacToeService: TicTacToeService
        get() = SingletonFactory.getInst(TicTacToeService::class.java)

    /*
     功能：向 ActorManagerService 注册 PlayerActor 的全部 Protobuf 处理器。
     */
    override fun registerHandlers() {
        actorManagerService.serve<PlayerActorId, PlayerActorState> {
            // ****************** 玩家请求 ******************

            // 功能：（Game.AccountActor -> Game.PlayerActor）转发已登录玩家的业务客户端请求
            protoRequest<PlayerClientMsgAsk, PlayerClientMsgAnswer> { actor ->
                playerService.handlePlayerClientMsg(actor, this)
            }

            // ****************** 非玩家请求 ******************

            // 功能：（Game.AccountActor -> Game.PlayerActor）选服进入游戏初始化玩家主档与断线重连
            protoSpawn<PlayerLoginAsk, PlayerLoginAnswer> { actor ->
                playerService.handlePlayerLogin(actor, this)
            }

            // 功能：（Game.AccountActor -> Game.PlayerActor）周期心跳驱动 5 分钟差异存盘
            protoRequest<PlayerHeartbeatAsk, PlayerHeartbeatAnswer> { actor ->
                playerService.handlePlayerHeartbeat(actor, this)
            }

            // 功能：（Game.PlayerDailyResetManager -> Game.PlayerActor）逻辑跨天检查刷新
            protoRequest<PlayerCheckDayAsk, PlayerCheckDayAnswer> { actor ->
                playerService.handlePlayerCheckDay(actor, this)
            }

            // 功能：（Center / Room -> Game.PlayerActor）向指定在线玩家推送下行包
            protoRequest<GamePushPlayerAsk, GamePushPlayerAnswer> { actor ->
                playerService.handlePushToPlayer(actor, this)
            }

            // 功能：（Center.ChatActor -> Game.PlayerActor）广播世界聊天等全服下行包
            protoRequest<GameBroadcastAsk, GameBroadcastAnswer> { actor ->
                playerService.handleBroadcastOnline(actor, this)
            }

            // 功能：（Center.TicTacToeMatchActor -> Game.PlayerActor）匹配成功绑定房间并推送客户端
            protoRequest<GameTicTacToeMatchSuccessAsk, GameTicTacToeMatchSuccessAnswer> { actor ->
                ticTacToeService.handleMatchSuccessNotify(actor, this)
            }

            // 功能：（Room.TicTacToeRoomActor -> Game.PlayerActor）终局结算更新战绩并解绑房间
            protoRequest<GameTicTacToeSettleAsk, GameTicTacToeSettleAnswer> { actor ->
                ticTacToeService.handleSettleNotify(actor, this)
            }

            // 功能：（Game.AccountActor -> Game.PlayerActor）玩家下线强制刷盘并清理在线状态
            protoRequest<PlayerLogoutAsk, PlayerLogoutAnswer> { actor ->
                playerService.handlePlayerLogout(actor, this)
            }

            // 功能：（GameStart.stop -> Game.PlayerActor）停服兜底刷盘并退出
            protoRequest<PlayerShutdownAsk, PlayerShutdownAnswer> { actor ->
                playerService.handlePlayerShutdown(actor, this)
            }
        }
    }
}
