package game

import game.center.CenterStart
import game.common.lifecycle.IServerStart
import game.common.nacos.NodeId
import game.common.nacos.NodeKind
import game.game.GameStart
import game.insight.InsightStart
import game.portal.PortalStart
import game.room.RoomStart
import io.github.oshai.kotlinlogging.KotlinLogging
import kotlinx.cli.ArgParser
import kotlinx.cli.ArgType
import kotlinx.cli.default
import kotlinx.cli.required
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.CompletableDeferred
import kotlinx.coroutines.ensureActive
import kotlinx.coroutines.runBlocking
import kotlin.system.exitProcess

private val logger = KotlinLogging.logger {}

/*
 功能：服务端统一启动入口，按 --kind 与 --id 启动对应节点并自动完成端口自增与优雅停机。
 */
fun main(args: Array<String>) = runBlocking {
    val parser = ArgParser("game-server")
    parser.prefixStyle = ArgParser.OptionPrefixStyle.GNU

    val kind by parser.option(
        ArgType.Choice<NodeKind>(),
        fullName = "kind",
        description = "可用节点类型（portal / game / center / room / insight）",
    ).required()
    val nodeIdValue by parser.option(
        ArgType.Int,
        fullName = "id",
        description = "同类型节点编号（从 1 开始自增，决定端口偏移）",
    ).default(1)

    parser.parse(args)

    val nodeId = NodeId(nodeIdValue)
    val starter: IServerStart = when (kind) {
        NodeKind.portal -> PortalStart
        NodeKind.game -> GameStart
        NodeKind.center -> CenterStart
        NodeKind.room -> RoomStart
        NodeKind.insight -> InsightStart
    }

    val shutdownSignal = CompletableDeferred<Unit>()
    Runtime.getRuntime().addShutdownHook(
        Thread({
            logger.info { "收到停机信号，开始优雅关闭节点: kind=$kind, id=$nodeId" }
            runBlocking {
                try {
                    starter.stop()
                } catch (throwable: Throwable) {
                    if (throwable is CancellationException) {
                        ensureActive()
                    }
                    logger.error(throwable) { "节点关闭过程发生异常" }
                }
            }
            shutdownSignal.complete(Unit)
        }, "shutdown-hook"),
    )

    try {
        starter.start(nodeId)
        val processName = "${kind.name}${nodeId.id}"
        logger.info {
            "\n\n============================================================\n" +
                "================ $processName 启动成功!!! ================\n" +
                "============================================================\n\n"
        }
        shutdownSignal.await()
    } catch (throwable: Throwable) {
        logger.error(throwable) { "节点启动失败: kind=$kind, id=$nodeId" }
        exitProcess(1)
    }
}
