package game.common

import game.common.actor.AkkaSystemManager
import game.common.config.ConfigLoader
import game.common.config.NetConfig
import game.common.constant.PackageConstant
import game.common.context.NodeContext
import game.common.coroutine.Dispatcher
import game.common.log.Log4j2
import game.common.modules.config.ConfigService
import game.common.modules.gameTime.GameTimeService
import game.common.mongo.Db
import game.common.mongo.GlobalDb
import game.common.mongo.Mongo
import game.common.nacos.NacosClient
import game.common.nacos.NacosServiceDiscovery
import game.common.nacos.NodeId
import game.common.nacos.NodeInfo
import game.common.nacos.NodeKind
import game.common.redis.RedisManager
import game.common.rpc.Cluster
import game.common.rpc.RpcClient
import game.common.service.ServiceLifecycle
import game.common.service.SingletonFactory
import io.github.oshai.kotlinlogging.KotlinLogging

/*
 功能：全节点公共启动与停机基座，负责 SingletonFactory 依赖装配、Akka 本地 ActorSystem 初始化与基础设施启停。
 */
object CommonStart {
    private val redisManager: RedisManager
        get() = SingletonFactory.getInst(RedisManager::class.java)

    private val logger = KotlinLogging.logger {}

    lateinit var netConfig: NetConfig
        private set

    val selfNodeInfo: NodeInfo
        get() = NodeContext.selfNodeInfo

    private var startedRedisManager: RedisManager? = null

    private val configService: ConfigService
        get() = SingletonFactory.getInst(ConfigService::class.java)

    private val gameTimeService: GameTimeService
        get() = SingletonFactory.getInst(GameTimeService::class.java)

    /*
     功能：初始化节点上下文、日志、Akka 本地系统、SingletonFactory、Nacos、Luban 配置、MongoDB、Redis、分布式时钟与服务发现。
     */
    suspend fun start(
        kind: NodeKind,
        nodeId: NodeId,
        vararg servicePackages: String,
    ): NodeInfo {
        NodeContext.initIdentity(kind, nodeId)
        val processName = NodeContext.processName
        Log4j2.reconfigure(processName)
        logger.info { "开始启动公共基础设施: process=$processName" }

        // 初始化本地 Akka Classic ActorSystem（provider = local）
        AkkaSystemManager.getOrStart()

        // 扫描并装配公共组件与本节点业务单例
        ServiceLifecycle.init(PackageConstant.COMMON_SERVICES, *servicePackages)

        // 初始化 Nacos 客户端并等待就绪
        NacosClient.init()

        // 加载 Luban 配置与网络端口配置
        configService.load()
        netConfig = ConfigLoader.load<NetConfig>("net")
        val localNodeInfo = NodeInfo.createLocal(kind, nodeId, netConfig)
        NodeContext.initNodeInfo(localNodeInfo)

        // 初始化 MongoDB 集合
        Mongo.init()
        Db.start()

        // 初始化 Redis 并恢复分布式逻辑时钟偏移
        startedRedisManager = redisManager
        redisManager.init()
        gameTimeService.loadOffset()

        // 加载全局分区码与首次开服时间
        GlobalDb.load()

        // 启动 Nacos 服务订阅
        NacosServiceDiscovery.start(NodeKind.entries)

        // 触发所有单例组件的 onAfterInit 钩子
        ServiceLifecycle.start()

        logger.info {
            "公共基础设施启动完成: process=$processName, rpc=${selfNodeInfo.privateIp}:${selfNodeInfo.privateRpcPort}"
        }
        return selfNodeInfo
    }

    /*
     功能：按逆序优雅关闭 Nacos 注销、业务单例与 Akka ActorSystem、Cluster 队列、RPC 连接池、Redis、MongoDB 与调度器。
     */
    suspend fun stop() {
        runStopStep("注销 Nacos 当前节点") {
            NacosClient.deregisterCurrentNode()
        }
        runStopStep("关闭全部单例组件与 Akka ActorSystem") {
            ServiceLifecycle.shutdown()
        }
        runStopStep("排空并关闭 Cluster 异步投递队列") {
            Cluster.shutdown()
        }
        runStopStep("关闭节点间 gRPC 客户端连接池") {
            RpcClient.closeAll()
        }
        runStopStep("关闭 Redis 连接") {
            startedRedisManager?.shutdown()
            startedRedisManager = null
        }
        runStopStep("关闭 MongoDB 连接") {
            Mongo.close()
        }
        runStopStep("关闭 Nacos 客户端") {
            NacosClient.shutdown()
        }
        runStopStep("关闭公共协程调度器") {
            Dispatcher.shutdown()
        }

        logger.info { "公共基础设施已优雅关闭" }
    }

    private suspend fun runStopStep(stepName: String, action: suspend () -> Unit) {
        try {
            action()
        } catch (exception: Throwable) {
            logger.error(exception) { "停机步骤执行异常（已隔离以继续后续资源释放）: $stepName" }
        }
    }
}
