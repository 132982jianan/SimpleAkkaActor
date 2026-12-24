package game.game.modules.actorHandler

import game.common.actor.ActorManagerService
import game.common.service.IActorHandler
import game.common.service.SingletonFactory
import game.game.modules.session.SessionService
import game.game.modules.session.actor.SessionActorId
import game.game.modules.session.actor.SessionActorState
import game.rpc.proto.SessionClientMsgAnswer
import game.rpc.proto.SessionClientMsgAsk
import game.rpc.proto.SessionConnectedAnswer
import game.rpc.proto.SessionConnectedAsk
import game.rpc.proto.SessionDisconnectedAnswer
import game.rpc.proto.SessionDisconnectedAsk
import game.rpc.proto.SessionKickAnswer
import game.rpc.proto.SessionKickAsk
import game.rpc.proto.SessionPushAnswer
import game.rpc.proto.SessionPushAsk
import game.rpc.proto.SessionShutdownAnswer
import game.rpc.proto.SessionShutdownAsk
import game.rpc.proto.SessionSyncGameTimeAnswer
import game.rpc.proto.SessionSyncGameTimeAsk

/*
 功能：SessionActor 的 Akka 邮箱 Protobuf 消息注册入口。
 */
class SessionActorHandler : IActorHandler {
    private val actorManagerService: ActorManagerService
        get() = SingletonFactory.getInst(ActorManagerService::class.java)

    private val sessionService: SessionService
        get() = SingletonFactory.getInst(SessionService::class.java)

    /*
     功能：向 ActorManagerService 注册 SessionActor 的全部 Protobuf 处理器。
     */
    override fun registerHandlers() {
        actorManagerService.serve<SessionActorId, SessionActorState> {
            // ****************** 玩家请求 ******************

            // 功能：（GameClientHandler -> Game.SessionActor）处理客户端上行业务消息
            protoRequest<SessionClientMsgAsk, SessionClientMsgAnswer> { actor ->
                sessionService.handleSessionClientMsg(actor, this)
            }

            // ****************** 非玩家请求 ******************

            // 功能：（GameClientHandler -> Game.SessionActor）Netty 加密握手完成创建会话
            protoSpawn<SessionConnectedAsk, SessionConnectedAnswer> { actor ->
                sessionService.handleSessionConnected(actor, this)
            }

            // 功能：（Game.AccountActor / Game.PlayerActor -> Game.SessionActor）向客户端连接推送业务下行包
            protoRequest<SessionPushAsk, SessionPushAnswer> { actor ->
                sessionService.handleSessionPush(actor, this)
            }

            // 功能：（Game.SessionService -> Game.SessionActor）分布式调时后推送最新逻辑时间
            protoRequest<SessionSyncGameTimeAsk, SessionSyncGameTimeAnswer> { actor ->
                sessionService.handleSessionSyncGameTime(actor, this)
            }

            // 功能：（Game.AccountActor -> Game.SessionActor）踢出旧会话连接
            protoRequest<SessionKickAsk, SessionKickAnswer> { actor ->
                sessionService.handleSessionKick(actor, this)
            }

            // 功能：（GameClientHandler -> Game.SessionActor）处理 WebSocket 连接断开事件
            protoRequest<SessionDisconnectedAsk, SessionDisconnectedAnswer> { actor ->
                sessionService.handleSessionDisconnected(actor, this)
            }

            // 功能：（GameStart.stop -> Game.SessionActor）节点停服关闭全部客户端会话
            protoRequest<SessionShutdownAsk, SessionShutdownAnswer> { actor ->
                sessionService.handleSessionShutdown(actor, this)
            }
        }
    }
}
