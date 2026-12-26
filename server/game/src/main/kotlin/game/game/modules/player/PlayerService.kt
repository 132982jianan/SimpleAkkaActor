package game.game.modules.player

import com.google.protobuf.Message
import game.common.actor.ActorManagerService
import game.common.service.IService
import game.common.service.SingletonFactory
import game.game.modules.player.actor.PlayerActor
import game.game.modules.player.actor.PlayerActorId
import game.game.modules.player.manager.PlayerManager
import game.rpc.proto.GameBroadcastAnswer
import game.rpc.proto.GameBroadcastAsk
import game.rpc.proto.GamePushPlayerAnswer
import game.rpc.proto.GamePushPlayerAsk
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
 功能：Game 玩家领域唯一对外服务入口，管理 PlayerActor 生命周期、存盘与下行推送。
 */
class PlayerService : IService {
    private val actorManagerService: ActorManagerService
        get() = SingletonFactory.getInst(ActorManagerService::class.java)

    private val playerManager: PlayerManager
        get() = SingletonFactory.getInst(PlayerManager::class.java)

    /*
     功能：向 PlayerActor 发起角色登录初始化调用。
     */
    suspend fun callPlayerLogin(playerId: Long, ask: PlayerLoginAsk): PlayerLoginAnswer {
        return actorManagerService.callProto(PlayerActorId(playerId), ask)
            ?: PlayerLoginAnswer.newBuilder().setOk(false).build()
    }

    /*
     功能：向 PlayerActor 发起角色登出强刷存盘调用。
     */
    suspend fun callPlayerLogout(playerId: Long, ask: PlayerLogoutAsk): PlayerLogoutAnswer {
        return actorManagerService.callProto(PlayerActorId(playerId), ask)
            ?: PlayerLogoutAnswer.newBuilder().setOk(false).build()
    }

    /*
     功能：向 PlayerActor 投递客户端上行业务请求。
     */
    fun postPlayerClientMsg(playerId: Long, ask: PlayerClientMsgAsk) {
        actorManagerService.postProto(PlayerActorId(playerId), ask)
    }

    /*
     功能：向 PlayerActor 投递心跳检查消息。
     */
    fun postPlayerHeartbeat(playerId: Long, ask: PlayerHeartbeatAsk) {
        actorManagerService.postProto(PlayerActorId(playerId), ask)
    }

    /*
     功能：将远端节点推送给指定在线玩家的包路由到对应 PlayerActor。
     */
    suspend fun callPushToPlayer(ask: GamePushPlayerAsk): GamePushPlayerAnswer {
        return actorManagerService.callProto(PlayerActorId(ask.playerId), ask)
            ?: GamePushPlayerAnswer.newBuilder().setOk(false).build()
    }

    /*
     功能：向本 Game 节点全部在线 PlayerActor 广播消息并返回投递人数。
     */
    fun broadcastOnline(ask: GameBroadcastAsk): GameBroadcastAnswer {
        val delivered = actorManagerService.broadcastProto(PlayerActorId::class, ask)
        return GameBroadcastAnswer.newBuilder().setDeliveredCount(delivered).build()
    }

    /*
     功能：停服兜底广播关闭全部残留 PlayerActor。
     */
    suspend fun callAllPlayerActorShutdown() {
        actorManagerService.finalizeProto(
            PlayerActorId::class,
            PlayerShutdownAsk.newBuilder().setReason("GameShutdown").build(),
        )
    }

    /*
     功能：发送结构化下行消息给指定在线玩家。
     */
    fun sendToPlayer(playerActor: PlayerActor, message: Message) {
        playerManager.sendToPlayer(playerActor, message)
    }

    /*
     功能：向玩家推送最新档案与战绩摘要。
     */
    fun pushPlayerInfo(playerActor: PlayerActor) {
        playerManager.pushPlayerInfo(playerActor)
    }

    /*
     功能：邮箱内处理角色登录。
     */
    suspend fun handlePlayerLogin(playerActor: PlayerActor, ask: PlayerLoginAsk): PlayerLoginAnswer {
        return playerManager.handlePlayerLogin(playerActor, ask)
    }

    /*
     功能：邮箱内处理客户端上行业务请求分发。
     */
    suspend fun handlePlayerClientMsg(playerActor: PlayerActor, ask: PlayerClientMsgAsk): PlayerClientMsgAnswer {
        return playerManager.handlePlayerClientMsg(playerActor, ask)
    }

    /*
     功能：邮箱内处理周期心跳存盘检查。
     */
    suspend fun handlePlayerHeartbeat(playerActor: PlayerActor, ask: PlayerHeartbeatAsk): PlayerHeartbeatAnswer {
        return playerManager.handlePlayerHeartbeat(playerActor, ask)
    }

    /*
     功能：邮箱内处理跨天刷新检查。
     */
    suspend fun handlePlayerCheckDay(playerActor: PlayerActor, ask: PlayerCheckDayAsk): PlayerCheckDayAnswer {
        return playerManager.handlePlayerCheckDay(playerActor, ask)
    }

    /*
     功能：邮箱内处理单播推送转发。
     */
    fun handlePushToPlayer(playerActor: PlayerActor, ask: GamePushPlayerAsk): GamePushPlayerAnswer {
        return playerManager.handlePushToPlayer(playerActor, ask)
    }

    /*
     功能：邮箱内处理全服广播转发。
     */
    fun handleBroadcastOnline(playerActor: PlayerActor, ask: GameBroadcastAsk): GameBroadcastAnswer {
        return playerManager.handleBroadcastOnline(playerActor, ask)
    }

    /*
     功能：邮箱内处理玩家登出下线。
     */
    suspend fun handlePlayerLogout(playerActor: PlayerActor, ask: PlayerLogoutAsk): PlayerLogoutAnswer {
        return playerManager.handlePlayerLogout(playerActor, ask)
    }

    /*
     功能：邮箱内处理停服强制刷盘。
     */
    suspend fun handlePlayerShutdown(playerActor: PlayerActor, ask: PlayerShutdownAsk): PlayerShutdownAnswer {
        return playerManager.handlePlayerShutdown(playerActor, ask)
    }
}
