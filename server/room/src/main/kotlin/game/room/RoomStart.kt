package game.room

import game.common.CommonStart
import game.common.constant.PackageConstant
import game.common.lifecycle.IServerStart
import game.common.log.CallOrigin
import game.common.log.CallOriginContext
import game.common.nacos.NacosClient
import game.common.nacos.NodeId
import game.common.nacos.NodeKind
import game.common.rpc.RpcServer
import game.common.service.SingletonFactory
import game.room.modules.tictactoe.TicTacToeRoomService
import game.room.rpc.TicTacToeRoomRpcImpl
import io.github.oshai.kotlinlogging.KotlinLogging
import kotlinx.coroutines.withContext

/*
 功能：Room 对局服唯一启动类，纯内存承载井字棋实时对局，支持多实例端口自增。
 */
object RoomStart : IServerStart {
    private val ticTacToeRoomService: TicTacToeRoomService
        get() = SingletonFactory.getInst(TicTacToeRoomService::class.java)

    private val ticTacToeRoomRpcImpl: TicTacToeRoomRpcImpl
        get() = SingletonFactory.getInst(TicTacToeRoomRpcImpl::class.java)

    private val logger = KotlinLogging.logger {}

    override val kind: NodeKind = NodeKind.room

    private var rpcServer: RpcServer? = null

    /*
     功能：初始化公共基础设施、启动井字棋 gRPC 服务并注册至 Nacos。
     */
    override suspend fun start(nodeId: NodeId) {
        val nodeInfo = CommonStart.start(
            kind = NodeKind.room,
            nodeId = nodeId,
            PackageConstant.ROOM_SERVICES,
        )

        val rpc = RpcServer(nodeInfo.privateRpcPort, ticTacToeRoomRpcImpl)
        rpc.start()
        rpcServer = rpc

        rpc.markReady()
        NacosClient.registerCurrentNode(nodeInfo)

        logger.info { "Room 节点启动完成: process=${nodeInfo.processName}, rpcPort=${nodeInfo.privateRpcPort}" }
    }

    /*
     功能：注销 Nacos、关闭全部进行中的井字棋房间 Actor、停止 gRPC 并释放公共资源。
     */
    override suspend fun stop() {
        try {
            NacosClient.deregisterCurrentNode()
            withContext(CallOriginContext(CallOrigin.formatComponent("RoomStart.stop"))) {
                try {
                    ticTacToeRoomService.callAllTicTacToeRoomActorShutdown()
                } catch (_: IllegalStateException) {
                    // 未完成装配时忽略关闭
                }
            }
            rpcServer?.stop()
            rpcServer = null
        } finally {
            CommonStart.stop()
        }

        logger.info { "Room 节点已停止" }
    }
}
