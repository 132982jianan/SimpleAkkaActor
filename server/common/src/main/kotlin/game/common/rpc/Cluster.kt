package game.common.rpc

import game.common.coroutine.Dispatcher
import game.common.log.CallOrigin
import game.common.log.CallOriginContext
import game.common.nacos.NacosServiceDiscovery
import game.common.nacos.NodeId
import game.common.nacos.NodeKind
import game.common.nacos.NodeSubscriber
import game.rpc.proto.CenterRpcServiceGrpcKt
import game.rpc.proto.DaemonRpcServiceGrpcKt
import game.rpc.proto.GameRpcServiceGrpcKt
import game.rpc.proto.TicTacToeRoomRpcServiceGrpcKt
import io.github.oshai.kotlinlogging.KotlinLogging
import java.util.concurrent.TimeUnit
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.async
import kotlinx.coroutines.awaitAll
import kotlinx.coroutines.channels.Channel
import kotlinx.coroutines.coroutineScope
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import kotlinx.coroutines.withTimeoutOrNull

private val logger = KotlinLogging.logger {}

/*
 功能：集群跨进程 gRPC 通信统一门面，提供挂起 call、有序异步 post 与按节点类型广播能力。
 */
object Cluster {
    private const val DEFAULT_TIMEOUT_SEC: Long = 10L
    private const val POST_LANE_COUNT: Int = 64

    private class PostLane(scope: CoroutineScope) {
        val channel = Channel<Pair<String, suspend () -> Unit>>(Channel.UNLIMITED)
        val worker = scope.launch {
            for ((origin, action) in channel) {
                withContext(CallOriginContext(origin)) {
                    action()
                }
            }
        }
    }

    private val postScope: CoroutineScope = CoroutineScope(SupervisorJob() + Dispatcher.Grpc)
    private val postLanes: Array<PostLane> by lazy {
        Array(POST_LANE_COUNT) { PostLane(postScope) }
    }

    private fun enqueuePost(callerOrigin: String, kind: NodeKind, nodeId: NodeId, action: suspend () -> Unit) {
        val hash = ((callerOrigin.hashCode() * 31 + kind.ordinal) * 31 + nodeId.id) and Int.MAX_VALUE
        val lane = postLanes[hash % POST_LANE_COUNT]
        lane.channel.trySend(callerOrigin to action)
    }

    /*
     功能：停服时排空并关闭跨节点异步 post 队列。
     */
    suspend fun shutdown(drainTimeoutMillis: Long = 3_000L) {
        val lanes = postLanes
        for (lane in lanes) {
            lane.channel.close()
        }
        withTimeoutOrNull(drainTimeoutMillis) {
            for (lane in lanes) {
                lane.worker.join()
            }
        }
        for (lane in lanes) {
            lane.worker.cancel()
        }
    }

    private val nodeKind2NodeSubscriberMap: Map<NodeKind, NodeSubscriber> by lazy {
        NodeKind.entries.associateWith { kind -> NodeSubscriber(kind) }
    }

    /*
     功能：获取指定节点类型的 Nacos 订阅与连接池管理器。
     */
    fun getNodeSubscriber(kind: NodeKind): NodeSubscriber {
        return nodeKind2NodeSubscriberMap.getValue(kind)
    }

    /*
     功能：通用同步挂起 gRPC 调用（call）。
     */
    suspend fun <S, R> call(
        kind: NodeKind,
        nodeId: NodeId,
        stubFactory: (RpcClient) -> S,
        block: suspend (S) -> R,
    ): R? {
        val rpcClient = getNodeSubscriber(kind).getRpcClient(nodeId) ?: return null
        return try {
            block(stubFactory(rpcClient))
        } catch (cancellationException: CancellationException) {
            throw cancellationException
        } catch (exception: Exception) {
            logger.warn(exception) { "Cluster.call 失败: kind=$kind, nodeId=$nodeId" }
            null
        }
    }

    /*
     功能：通用异步 fire-and-forget gRPC 投递（post），同发送方发往同节点严格保序。
     */
    fun <S> post(
        kind: NodeKind,
        nodeId: NodeId,
        stubFactory: (RpcClient) -> S,
        block: suspend (S) -> Unit,
    ) {
        val rpcClient = getNodeSubscriber(kind).getRpcClient(nodeId) ?: return
        val callerOrigin = CallOrigin.currentOrInfer()
        enqueuePost(callerOrigin, kind, nodeId) {
            try {
                block(stubFactory(rpcClient))
            } catch (cancellationException: CancellationException) {
                throw cancellationException
            } catch (exception: Exception) {
                logger.warn(exception) { "Cluster.post 失败: kind=$kind, nodeId=$nodeId" }
            }
        }
    }

    /*
     功能：并发调用指定 NodeKind 下的全部健康节点，汇总每个节点的成功或失败结果。
     */
    suspend fun <S, R> callAllByNodeKind(
        kind: NodeKind,
        stubFactory: (RpcClient) -> S,
        block: suspend (S) -> R,
    ): Map<NodeId, Result<R>> = coroutineScope {
        val nodeId2RpcClientMap = getNodeSubscriber(kind).getAllClients()
        nodeId2RpcClientMap.entries.map { (nodeId, rpcClient) ->
            async {
                val rpcResult = try {
                    Result.success(block(stubFactory(rpcClient)))
                } catch (cancellationException: CancellationException) {
                    throw cancellationException
                } catch (exception: Exception) {
                    Result.failure(exception)
                }
                nodeId to rpcResult
            }
        }.awaitAll().toMap()
    }

    /*
     功能：向指定 NodeKind 下的全部健康节点异步广播 gRPC 调用。
     */
    fun <S> postAllByNodeKind(
        kind: NodeKind,
        stubFactory: (RpcClient) -> S,
        block: suspend (S) -> Unit,
    ) {
        val nodeId2RpcClientMap = getNodeSubscriber(kind).getAllClients()
        val callerOrigin = CallOrigin.currentOrInfer()
        for ((nodeId, rpcClient) in nodeId2RpcClientMap) {
            enqueuePost(callerOrigin, kind, nodeId) {
                try {
                    block(stubFactory(rpcClient))
                } catch (cancellationException: CancellationException) {
                    throw cancellationException
                } catch (exception: Exception) {
                    logger.warn(exception) { "Cluster.postAllByNodeKind 失败: kind=$kind, nodeId=$nodeId" }
                }
            }
        }
    }

    private fun gameStub(rpcClient: RpcClient): GameRpcServiceGrpcKt.GameRpcServiceCoroutineStub {
        return GameRpcServiceGrpcKt.GameRpcServiceCoroutineStub(rpcClient.channel)
            .withDeadlineAfter(DEFAULT_TIMEOUT_SEC, TimeUnit.SECONDS)
    }

    private fun centerStub(rpcClient: RpcClient): CenterRpcServiceGrpcKt.CenterRpcServiceCoroutineStub {
        return CenterRpcServiceGrpcKt.CenterRpcServiceCoroutineStub(rpcClient.channel)
            .withDeadlineAfter(DEFAULT_TIMEOUT_SEC, TimeUnit.SECONDS)
    }

    private fun ticTacToeRoomStub(rpcClient: RpcClient): TicTacToeRoomRpcServiceGrpcKt.TicTacToeRoomRpcServiceCoroutineStub {
        return TicTacToeRoomRpcServiceGrpcKt.TicTacToeRoomRpcServiceCoroutineStub(rpcClient.channel)
            .withDeadlineAfter(DEFAULT_TIMEOUT_SEC, TimeUnit.SECONDS)
    }

    private fun daemonStub(rpcClient: RpcClient): DaemonRpcServiceGrpcKt.DaemonRpcServiceCoroutineStub {
        return DaemonRpcServiceGrpcKt.DaemonRpcServiceCoroutineStub(rpcClient.channel)
            .withDeadlineAfter(DEFAULT_TIMEOUT_SEC, TimeUnit.SECONDS)
    }

    /*
     功能：挂起调用指定 Game 节点的 GameRpcService。
     */
    suspend fun <R> callGame(
        gameNodeId: NodeId,
        block: suspend (GameRpcServiceGrpcKt.GameRpcServiceCoroutineStub) -> R,
    ): R? {
        return call(NodeKind.game, gameNodeId, ::gameStub, block)
    }

    /*
     功能：异步投递到指定 Game 节点的 GameRpcService。
     */
    fun postGame(
        gameNodeId: NodeId,
        block: suspend (GameRpcServiceGrpcKt.GameRpcServiceCoroutineStub) -> Unit,
    ) {
        post(NodeKind.game, gameNodeId, ::gameStub, block)
    }

    /*
     功能：向所有在线 Game 节点异步广播调用 GameRpcService。
     */
    fun postAllGame(
        block: suspend (GameRpcServiceGrpcKt.GameRpcServiceCoroutineStub) -> Unit,
    ) {
        postAllByNodeKind(NodeKind.game, ::gameStub, block)
    }

    /*
     功能：挂起调用 Center 中心服的 CenterRpcService。
     */
    suspend fun <R> callCenter(
        block: suspend (CenterRpcServiceGrpcKt.CenterRpcServiceCoroutineStub) -> R,
    ): R? {
        val centerNode = NacosServiceDiscovery.chooseSingle(NodeKind.center) ?: return null
        return call(NodeKind.center, centerNode.nodeId, ::centerStub, block)
    }

    /*
     功能：异步投递到 Center 中心服的 CenterRpcService。
     */
    fun postCenter(
        block: suspend (CenterRpcServiceGrpcKt.CenterRpcServiceCoroutineStub) -> Unit,
    ) {
        val centerNode = NacosServiceDiscovery.chooseSingle(NodeKind.center) ?: return
        post(NodeKind.center, centerNode.nodeId, ::centerStub, block)
    }

    /*
     功能：挂起调用指定 Room 节点的 TicTacToeRoomRpcService。
     */
    suspend fun <R> callTicTacToeRoom(
        roomNodeId: NodeId,
        block: suspend (TicTacToeRoomRpcServiceGrpcKt.TicTacToeRoomRpcServiceCoroutineStub) -> R,
    ): R? {
        return call(NodeKind.room, roomNodeId, ::ticTacToeRoomStub, block)
    }

    /*
     功能：异步投递到指定 Room 节点的 TicTacToeRoomRpcService。
     */
    fun postTicTacToeRoom(
        roomNodeId: NodeId,
        block: suspend (TicTacToeRoomRpcServiceGrpcKt.TicTacToeRoomRpcServiceCoroutineStub) -> Unit,
    ) {
        post(NodeKind.room, roomNodeId, ::ticTacToeRoomStub, block)
    }

    /*
     功能：并发调用指定 NodeKind 全部节点的 DaemonRpcService（供 Insight 运维巡检、调时与热重载使用）。
     */
    suspend fun <R> callAllDaemon(
        kind: NodeKind,
        block: suspend (DaemonRpcServiceGrpcKt.DaemonRpcServiceCoroutineStub) -> R,
    ): Map<NodeId, Result<R>> {
        return callAllByNodeKind(kind, ::daemonStub, block)
    }
}
