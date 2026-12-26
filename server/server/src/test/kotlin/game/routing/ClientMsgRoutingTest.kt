package game.routing

import game.common.constant.PackageConstant
import game.common.proto.ClientMsgProtocol
import game.common.service.ServiceLifecycle
import game.common.service.SingletonFactory
import game.game.clientMessage.registry.PlayerRequestRegistry
import game.game.modules.account.actor.AccountActor
import game.game.modules.player.actor.PlayerActor
import game.game.modules.session.actor.SessionActor
import game.proto.MsgId
import kotlinx.coroutines.runBlocking
import org.junit.jupiter.api.AfterEach
import org.junit.jupiter.api.Test
import kotlin.test.assertNotNull
import kotlin.test.assertNull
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
            val registry = SingletonFactory.getInst(PlayerRequestRegistry::class.java)
            val requestMsgIds = MsgId.values().filter(ClientMsgProtocol::isRequest)
            assertTrue(requestMsgIds.isNotEmpty())

            assertNotNull(registry.find<SessionActor>(MsgId.MsgAccountLoginReq))
            assertNotNull(registry.find<AccountActor>(MsgId.MsgPlayerLoginReq))
            assertNotNull(registry.find<PlayerActor>(MsgId.MsgChatHistoryReq))
            assertNotNull(registry.find<PlayerActor>(MsgId.MsgTicTacToeMoveReq))
            assertNull(registry.find<SessionActor>(MsgId.MsgChatHistoryReq))
            assertNull(registry.find<AccountActor>(MsgId.MsgChatHistoryReq))

            for (reqId in requestMsgIds) {
                val matchedCount = listOfNotNull(
                    registry.find<SessionActor>(reqId),
                    registry.find<AccountActor>(reqId),
                    registry.find<PlayerActor>(reqId),
                ).size
                assertTrue(matchedCount == 1, "请求 $reqId 必须唯一归属于 SessionActor / AccountActor / PlayerActor 之一")
                val invalidReply = ClientMsgProtocol.buildInvalidRequestReply(reqId)
                assertTrue(invalidReply.msgId.number % 2 == 0, "错误回包必须为偶数 Resp 协议号: $reqId")
            }
        }
    }
}
