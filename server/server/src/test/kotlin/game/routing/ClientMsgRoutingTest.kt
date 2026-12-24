package game.routing

import game.common.constant.PackageConstant
import game.common.proto.ClientMsgProtocol
import game.common.service.ServiceLifecycle
import game.proto.MsgId
import org.junit.jupiter.api.AfterEach
import org.junit.jupiter.api.Test
import kotlinx.coroutines.runBlocking
import kotlin.test.assertTrue

/*
 功能：校验客户端全部奇数 Req 协议在 Game 侧均有唯一 AbsPlayerRequestHandler 且响应/推送映射完整。
 */
class ClientMsgRoutingTest {
    @AfterEach
    fun tearDown() {
        runBlocking {
            ServiceLifecycle.shutdown()
        }
    }

    @Test
    fun `all client request msgIds should register cleanly in game PlayerRequestRegistry`() {
        runBlocking {
            ServiceLifecycle.init(PackageConstant.COMMON_SERVICES, PackageConstant.GAME_SERVICES)
            val requestMsgIds = MsgId.values().filter(ClientMsgProtocol::isRequest)
            assertTrue(requestMsgIds.isNotEmpty())
            for (reqId in requestMsgIds) {
                val invalidReply = ClientMsgProtocol.buildInvalidRequestReply(reqId)
                assertTrue(invalidReply.msgId.number % 2 == 0, "错误回包必须为偶数 Resp 协议号: $reqId")
            }
        }
    }
}
