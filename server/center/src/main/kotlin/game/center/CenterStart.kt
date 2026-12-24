package game.center

import game.center.rpc.CenterRpcImpl
import game.common.CommonStart
import game.common.constant.PackageConstant
import game.common.lifecycle.IServerStart
import game.common.nacos.NacosClient
import game.common.nacos.NodeId
import game.common.nacos.NodeKind
import game.common.rpc.RpcServer
import game.common.service.SingletonFactory
import io.github.oshai.kotlinlogging.KotlinLogging

/*
 功能：Center 中心服唯一启动类，承载井字棋匹配、纯内存房间路由、在线目录与世界聊天。
 */
object CenterStart : IServerStart {
    private val centerRpcImpl: CenterRpcImpl
        get() = SingletonFactory.getInst(CenterRpcImpl::class.java)

    private val logger = KotlinLogging.logger {}

    override val kind: NodeKind = NodeKind.center

    private var rpcServer: RpcServer? = null

    /*
     功能：初始化公共基础设施、启动 CenterRpcService 并向 Nacos 注册本节点。
     */
    override suspend fun start(nodeId: NodeId) {
        val nodeInfo = CommonStart.start(
            kind = NodeKind.center,
            nodeId = nodeId,
            PackageConstant.CENTER_SERVICES,
        )

        val rpc = RpcServer(nodeInfo.privateRpcPort, centerRpcImpl)
        rpc.start()
        rpcServer = rpc

        rpc.markReady()
        NacosClient.registerCurrentNode(nodeInfo)

        logger.info { "Center 节点启动完成: process=${nodeInfo.processName}, rpcPort=${nodeInfo.privateRpcPort}" }
    }

    /*
     功能：从 Nacos 注销本节点、关闭 gRPC 服务并优雅释放全部 Akka Actor 与公共资源。
     */
    override suspend fun stop() {
        try {
            NacosClient.deregisterCurrentNode()
            rpcServer?.stop()
            rpcServer = null
        } finally {
            CommonStart.stop()
        }

        logger.info { "Center 节点已停止" }
    }
}
