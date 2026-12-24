package game.game.modules.actorHandler

import game.common.actor.ActorManagerService
import game.common.service.IActorHandler
import game.common.service.SingletonFactory
import game.game.modules.account.AccountService
import game.game.modules.account.actor.AccountActorId
import game.game.modules.account.actor.AccountActorState
import game.rpc.proto.AccountHeartbeatAnswer
import game.rpc.proto.AccountHeartbeatAsk
import game.rpc.proto.AccountShutdownAnswer
import game.rpc.proto.AccountShutdownAsk
import game.rpc.proto.GameAccountLoginAnswer
import game.rpc.proto.GameAccountLoginAsk
import game.rpc.proto.GameAccountLogoutAnswer
import game.rpc.proto.GameAccountLogoutAsk
import game.rpc.proto.GameClientMsgAnswer
import game.rpc.proto.GameClientMsgAsk
import game.rpc.proto.GameKickAccountAnswer
import game.rpc.proto.GameKickAccountAsk

/*
 功能：AccountActor 的 Akka 邮箱 Protobuf 消息注册入口。
 */
class AccountActorHandler : IActorHandler {
    private val actorManagerService: ActorManagerService
        get() = SingletonFactory.getInst(ActorManagerService::class.java)

    private val accountService: AccountService
        get() = SingletonFactory.getInst(AccountService::class.java)

    /*
     功能：向 ActorManagerService 注册 AccountActor 的全部 Protobuf 处理器。
     */
    override fun registerHandlers() {
        actorManagerService.serve<AccountActorId, AccountActorState> {
            // ****************** 玩家请求 ******************

            // 功能：（Game.SessionActor -> Game.AccountActor）账号原子占位与跨服互踢登录
            protoRequestSpawn<GameAccountLoginAsk, GameAccountLoginAnswer> { actor, spawning ->
                accountService.handleAccountLogin(actor, this, spawning)
            }

            // 功能：（Game.SessionActor -> Game.AccountActor）处理区服/角色登录并转发后续业务消息
            protoRequest<GameClientMsgAsk, GameClientMsgAnswer> { actor ->
                accountService.handleAccountClientMsg(actor, this)
            }

            // ****************** 非玩家请求 ******************

            // 功能：（Game.SessionActor -> Game.AccountActor）转发心跳至在线 PlayerActor
            protoRequest<AccountHeartbeatAsk, AccountHeartbeatAnswer> { actor ->
                accountService.handleAccountHeartbeat(actor, this)
            }

            // 功能：（Game.SessionActor -> Game.AccountActor）会话断开触发账号登出与占位释放
            protoRequest<GameAccountLogoutAsk, GameAccountLogoutAnswer> { actor ->
                accountService.handleAccountLogout(actor, this)
            }

            // 功能：（GameRpcImpl -> Game.AccountActor）跨服互踢踢出旧连接并释放占位
            protoRequest<GameKickAccountAsk, GameKickAccountAnswer> { actor ->
                accountService.handleKickAccount(actor, this)
            }

            // 功能：（GameStart.stop -> Game.AccountActor）停服登出本节点全部在线账号
            protoRequest<AccountShutdownAsk, AccountShutdownAnswer> { actor ->
                accountService.handleAccountShutdown(actor, this)
            }
        }
    }
}
