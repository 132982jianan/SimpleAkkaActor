package game.center.modules.online

import game.center.modules.online.actor.OnlineActor
import game.center.modules.online.actor.OnlineActorId
import game.center.modules.online.manager.OnlineManager
import game.common.actor.ActorManagerService
import game.common.service.IService
import game.common.service.SingletonFactory
import game.rpc.proto.CenterPlayerOfflineAnswer
import game.rpc.proto.CenterPlayerOfflineAsk
import game.rpc.proto.CenterPlayerOnlineAnswer
import game.rpc.proto.CenterPlayerOnlineAsk

/*
 功能：Center 在线会话领域唯一对外服务入口。
 */
class OnlineService : IService {
    private val actorManagerService: ActorManagerService
        get() = SingletonFactory.getInst(ActorManagerService::class.java)

    private val onlineManager: OnlineManager
        get() = SingletonFactory.getInst(OnlineManager::class.java)

    /*
     功能：向 OnlineActor 发起玩家上线登记调用。
     */
    suspend fun callPlayerOnline(ask: CenterPlayerOnlineAsk): CenterPlayerOnlineAnswer {
        return actorManagerService.callProto(OnlineActorId, ask)
            ?: CenterPlayerOnlineAnswer.newBuilder().setOk(false).build()
    }

    /*
     功能：向 OnlineActor 发起玩家下线注销调用。
     */
    suspend fun callPlayerOffline(ask: CenterPlayerOfflineAsk): CenterPlayerOfflineAnswer {
        return actorManagerService.callProto(OnlineActorId, ask)
            ?: CenterPlayerOfflineAnswer.newBuilder().setOk(false).build()
    }

    /*
     功能：邮箱内处理玩家上线登记。
     */
    fun handlePlayerOnline(onlineActor: OnlineActor, ask: CenterPlayerOnlineAsk): CenterPlayerOnlineAnswer {
        return onlineManager.handlePlayerOnline(onlineActor, ask)
    }

    /*
     功能：邮箱内处理玩家下线注销。
     */
    suspend fun handlePlayerOffline(onlineActor: OnlineActor, ask: CenterPlayerOfflineAsk): CenterPlayerOfflineAnswer {
        return onlineManager.handlePlayerOffline(onlineActor, ask)
    }
}
