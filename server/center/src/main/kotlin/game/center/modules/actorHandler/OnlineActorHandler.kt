package game.center.modules.actorHandler

import game.center.modules.online.OnlineService
import game.center.modules.online.actor.OnlineActorId
import game.center.modules.online.actor.OnlineActorState
import game.common.actor.ActorManagerService
import game.common.service.IActorHandler
import game.common.service.SingletonFactory
import game.rpc.proto.CenterPlayerOfflineAnswer
import game.rpc.proto.CenterPlayerOfflineAsk
import game.rpc.proto.CenterPlayerOnlineAnswer
import game.rpc.proto.CenterPlayerOnlineAsk

/*
 功能：OnlineActor 的 Akka 邮箱 Protobuf 消息注册入口。
 */
class OnlineActorHandler : IActorHandler {
    private val actorManagerService: ActorManagerService
        get() = SingletonFactory.getInst(ActorManagerService::class.java)

    private val onlineService: OnlineService
        get() = SingletonFactory.getInst(OnlineService::class.java)

    /*
     功能：向 ActorManagerService 注册在线会话 Actor 的全部 Protobuf 处理器。
     */
    override fun registerHandlers() {
        actorManagerService.serve<OnlineActorId, OnlineActorState> {
            // ****************** 非玩家请求 ******************

            // 功能：（Game.PlayerActor -> Center.OnlineActor）登记玩家在线路由
            protoRequestSpawn<CenterPlayerOnlineAsk, CenterPlayerOnlineAnswer> { actor ->
                onlineService.handlePlayerOnline(actor, this)
            }

            // 功能：（Game.PlayerActor -> Center.OnlineActor）注销玩家在线路由并清理匹配队列
            protoRequestSpawn<CenterPlayerOfflineAsk, CenterPlayerOfflineAnswer> { actor ->
                onlineService.handlePlayerOffline(actor, this)
            }
        }
    }
}
