package game.game.modules.account

import game.common.actor.ActorManagerService
import game.common.service.IService
import game.common.service.SingletonFactory
import game.game.modules.account.actor.AccountActor
import game.game.modules.account.actor.AccountActorId
import game.game.modules.account.manager.AccountManager
import game.proto.ErrorCode
import game.proto.PlayerLoginReq
import game.proto.SectorListReq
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
 功能：Game 账号领域唯一对外服务入口，负责 AccountActor 的占位登录、跨服互踢与选服转发。
 */
class AccountService : IService {
    private val actorManagerService: ActorManagerService
        get() = SingletonFactory.getInst(ActorManagerService::class.java)

    private val accountManager: AccountManager
        get() = SingletonFactory.getInst(AccountManager::class.java)

    /*
     功能：向 AccountActor 发起账号登录占位调用。
     */
    suspend fun callAccountLogin(ask: GameAccountLoginAsk): GameAccountLoginAnswer {
        return actorManagerService.callProto(AccountActorId(ask.accountId), ask)
            ?: GameAccountLoginAnswer.newBuilder()
                .setOk(false)
                .setErrorCode(ErrorCode.ErrSystem)
                .setMessage("账号服务暂不可用")
                .build()
    }

    /*
     功能：向 AccountActor 投递客户端上行业务请求。
     */
    fun postAccountClientMsg(accountId: String, ask: GameClientMsgAsk) {
        actorManagerService.postProto(AccountActorId(accountId), ask)
    }

    /*
     功能：向 AccountActor 投递客户端心跳。
     */
    fun postAccountHeartbeat(accountId: String, ask: AccountHeartbeatAsk) {
        actorManagerService.postProto(AccountActorId(accountId), ask)
    }

    /*
     功能：向 AccountActor 投递会话断开登出通知。
     */
    fun postAccountLogout(accountId: String, ask: GameAccountLogoutAsk) {
        actorManagerService.postProto(AccountActorId(accountId), ask)
    }

    /*
     功能：跨 Game gRPC 发起踢出旧账号调用。
     */
    suspend fun callKickAccount(ask: GameKickAccountAsk): GameKickAccountAnswer {
        return actorManagerService.callProto(AccountActorId(ask.accountId), ask)
            ?: GameKickAccountAnswer.newBuilder().setOk(false).build()
    }

    /*
     功能：停服时广播关闭本节点全部在线 AccountActor（触发 PlayerActor 刷盘与占位释放）并等待退出。
     */
    suspend fun callAllAccountActorShutdown() {
        actorManagerService.finalizeProto(
            AccountActorId::class,
            AccountShutdownAsk.newBuilder().setReason("GameShutdown").build(),
        )
    }

    /*
     功能：邮箱内处理账号登录占位与互踢。
     */
    suspend fun handleAccountLogin(
        accountActor: AccountActor,
        ask: GameAccountLoginAsk,
        spawning: Boolean,
    ): GameAccountLoginAnswer {
        return accountManager.handleAccountLogin(accountActor, ask, spawning)
    }

    /*
     功能：邮箱内处理客户端上行消息转发。
     */
    suspend fun handleAccountClientMsg(accountActor: AccountActor, ask: GameClientMsgAsk): GameClientMsgAnswer {
        return accountManager.handleAccountClientMsg(accountActor, ask)
    }

    /*
     功能：邮箱内处理获取区服列表请求。
     */
    suspend fun handleSectorList(accountActor: AccountActor, request: SectorListReq) {
        accountManager.handleSectorList(accountActor, request)
    }

    /*
     功能：邮箱内处理选服角色登录请求。
     */
    suspend fun handlePlayerLogin(accountActor: AccountActor, request: PlayerLoginReq) {
        accountManager.handlePlayerLogin(accountActor, request)
    }

    /*
     功能：邮箱内处理心跳转发。
     */
    fun handleAccountHeartbeat(accountActor: AccountActor, ask: AccountHeartbeatAsk): AccountHeartbeatAnswer {
        return accountManager.handleAccountHeartbeat(accountActor, ask)
    }

    /*
     功能：邮箱内处理账号登出清理。
     */
    suspend fun handleAccountLogout(accountActor: AccountActor, ask: GameAccountLogoutAsk): GameAccountLogoutAnswer {
        return accountManager.handleAccountLogout(accountActor, ask)
    }

    /*
     功能：邮箱内处理跨服互踢。
     */
    suspend fun handleKickAccount(accountActor: AccountActor, ask: GameKickAccountAsk): GameKickAccountAnswer {
        return accountManager.handleKickAccount(accountActor, ask)
    }

    /*
     功能：邮箱内处理停服清理。
     */
    suspend fun handleAccountShutdown(accountActor: AccountActor, ask: AccountShutdownAsk): AccountShutdownAnswer {
        return accountManager.handleAccountShutdown(accountActor, ask)
    }
}
