package game.common.actor

import com.google.protobuf.MessageLite
import game.common.service.IService
import java.util.concurrent.ConcurrentHashMap
import kotlin.reflect.KClass

/*
 功能：全局 Akka Actor 管理器，统一管理当前节点上所有 ActorGroup 的注册、纯 Protobuf 投递、挂起调用、广播与优雅停机。
 */
class ActorManagerService : IService {
    private val actorIdClass2ActorGroupMap = ConcurrentHashMap<KClass<out ActorIdBase>, ActorGroup<*, *>>()

    /*
     功能：注册并初始化指定 ActorId 类型的 Akka Actor 分组。
     */
    inline fun <reified ActorId : ActorIdBase, ActorState : ActorStateBase<ActorId>> serve(
        block: ActorRegistryBuilder<ActorId, ActorState>.() -> Unit,
    ): ActorGroup<ActorId, ActorState> {
        val builder = ActorRegistryBuilder<ActorId, ActorState>()
        builder.block()
        val group = ActorGroup(builder.build())
        registerGroup(ActorId::class, group)
        return group
    }

    /*
     功能：登记 ActorGroup，重复注册同一 ActorId 类型时启动期快速失败。
     */
    fun <ActorId : ActorIdBase, ActorState : ActorStateBase<ActorId>> registerGroup(
        idType: KClass<ActorId>,
        group: ActorGroup<ActorId, ActorState>,
    ) {
        val previous = actorIdClass2ActorGroupMap.putIfAbsent(idType, group)
        require(previous == null) { "ActorId 分组重复注册: ${idType.qualifiedName}" }
    }

    @Suppress("UNCHECKED_CAST")
    private fun <ActorId : ActorIdBase> getGroup(
        idType: KClass<out ActorId>,
    ): ActorGroup<ActorId, ActorStateBase<ActorId>>? {
        return actorIdClass2ActorGroupMap[idType] as? ActorGroup<ActorId, ActorStateBase<ActorId>>
    }

    /*
     功能：使用原生 Protobuf 消息异步投递到目标 Akka Actor（fire-and-forget）。
     */
    fun <ActorId : ActorIdBase, Ask : MessageLite> postProto(
        actorId: ActorId,
        proto: Ask,
        initialState: ActorStateBase<ActorId>? = null,
    ): Unit? {
        val group = getGroup(actorId::class) ?: return null
        return group.postProto(actorId, proto, initialState)
    }

    /*
     功能：使用原生 Protobuf 消息挂起调用目标 Akka Actor 并直接返回原生 Protobuf Answer。
     */
    suspend fun <ActorId : ActorIdBase, Ask : MessageLite, Answer : MessageLite> callProto(
        actorId: ActorId,
        proto: Ask,
    ): Answer? {
        val group = getGroup(actorId::class) ?: return null
        return group.callProto(actorId, proto)
    }

    /*
     功能：向指定 ActorId 类型的全部活跃 Akka Actor 广播原生 Protobuf 消息。
     */
    fun <ActorId : ActorIdBase, Ask : MessageLite> broadcastProto(
        idType: KClass<ActorId>,
        proto: Ask,
    ): Int {
        val group = getGroup(idType) ?: return 0
        return group.broadcastProto(proto)
    }

    /*
     功能：泛化便捷重载，向指定 ActorId 类型的全部活跃 Akka Actor 广播原生 Protobuf 消息。
     */
    inline fun <reified ActorId : ActorIdBase, Ask : MessageLite> broadcastProto(
        proto: Ask,
    ): Int {
        return broadcastProto(ActorId::class, proto)
    }

    /*
     功能：停服阶段停止接受新建、广播终结 Protobuf 并等待所有同类 Akka Actor 退出。
     */
    suspend fun <ActorId : ActorIdBase, Ask : MessageLite> finalizeProto(
        idType: KClass<ActorId>,
        proto: Ask,
    ) {
        val group = getGroup(idType) ?: return
        group.closeAccepting()
        group.broadcastProto(proto)
        group.join()
    }

    /*
     功能：服务优雅关闭时停止全部 ActorGroup 并关闭本地 Akka ActorSystem。
     */
    override suspend fun onShutdown() {
        val groups = actorIdClass2ActorGroupMap.values.toList()
        for (group in groups) {
            group.closeAccepting()
        }
        for (group in groups) {
            group.shutdown()
        }
        actorIdClass2ActorGroupMap.clear()
        AkkaSystemManager.shutdown()
    }
}
