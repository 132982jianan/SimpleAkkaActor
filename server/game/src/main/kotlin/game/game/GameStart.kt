package game.game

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
import game.game.modules.account.AccountService
import game.game.modules.player.PlayerService
import game.game.modules.session.SessionService
import game.game.netty.GameWsServer
import game.game.rpc.GameRpcImpl
import io.github.oshai.kotlinlogging.KotlinLogging
import kotlinx.coroutines.withContext

/*
 功能：Game 逻辑与 WebSocket 网关服唯一启动类，支持多实例端口自增与优雅停服刷盘。
 */
object GameStart : IServerStart {
    private val accountService: AccountService
        get() = SingletonFactory.getInst(AccountService::class.java)

    private val playerService: PlayerService
        get() = SingletonFactory.getInst(PlayerService::class.java)

    private val sessionService: SessionService
        get() = SingletonFactory.getInst(SessionService::class.java)

    private val gameRpcImpl: GameRpcImpl
        get() = SingletonFactory.getInst(GameRpcImpl::class.java)

    private val logger = KotlinLogging.logger {}

    override val kind: NodeKind = NodeKind.game

    private var wsServer: GameWsServer? = null
    private var rpcServer: RpcServer? = null

    /*
     功能：初始化公共基础设施、启动 GameRpcService 与 Netty WebSocket 服务并注册至 Nacos。
     */
    override suspend fun start(nodeId: NodeId) {
        val nodeInfo = CommonStart.start(
            kind = NodeKind.game,
            nodeId = nodeId,
            PackageConstant.GAME_SERVICES,
        )

        val rpc = RpcServer(nodeInfo.privateRpcPort, gameRpcImpl)
        rpc.start()
        rpcServer = rpc

        val ws = GameWsServer(nodeId, CommonStart.netConfig.listenWsPort(nodeId), sessionService)
        wsServer = ws
        ws.start()

        rpc.markReady()
        NacosClient.registerCurrentNode(nodeInfo)

        logger.info {
            "Game 节点启动完成: process=${nodeInfo.processName}, wsPort=${CommonStart.netConfig.listenWsPort(nodeId)}, rpcPort=${nodeInfo.privateRpcPort}"
        }
    }

    /*
     功能：停止接收新连接、依次优雅登出刷盘全部账号/玩家/会话、关闭 RPC 并释放公共资源。
     */
    override suspend fun stop() {
        try {
            NacosClient.deregisterCurrentNode()
            wsServer?.stopAccepting()

            withContext(CallOriginContext(CallOrigin.formatComponent("GameStart.stop"))) {
                try {
                    accountService.callAllAccountActorShutdown()
                } catch (_: IllegalStateException) {
                }
                try {
                    playerService.callAllPlayerActorShutdown()
                } catch (_: IllegalStateException) {
                }
                if (wsServer != null) {
                    sessionService.callAllSessionActorShutdown()
                    wsServer?.stop()
                    wsServer = null
                }
            }

            rpcServer?.stop()
            rpcServer = null
        } finally {
            CommonStart.stop()
        }

        logger.info { "Game 节点已停止" }
    }
}
