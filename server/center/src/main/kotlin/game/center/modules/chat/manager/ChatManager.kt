package game.center.modules.chat.manager

import game.center.modules.chat.actor.ChatActor
import game.center.modules.chat.actor.ChatActorState
import game.common.modules.chat.config.ChatConfigModule
import game.common.modules.id.IdService
import game.common.proto.ClientMsgProtocol
import game.common.rpc.Cluster
import game.common.service.IService
import game.common.service.SingletonFactory
import game.common.time.GameClock
import game.proto.ChatChannel
import game.proto.ChatHistoryResp
import game.proto.ChatMessage
import game.proto.ChatMessagePush
import game.proto.ErrorCode
import game.rpc.proto.CenterQueryWorldChatHistoryAnswer
import game.rpc.proto.CenterQueryWorldChatHistoryAsk
import game.rpc.proto.CenterSendWorldChatAnswer
import game.rpc.proto.CenterSendWorldChatAsk
import game.rpc.proto.GameBroadcastAsk

/*
 功能：世界大厅聊天业务逻辑管理器，在 ChatActor 邮箱内串行维护最近 50 条历史并向全服 Game 广播。
 */
class ChatManager : IService {
    private val idService: IdService
        get() = SingletonFactory.getInst(IdService::class.java)

    private fun ensureState(chatActor: ChatActor): ChatActorState {
        if (!chatActor.hasState()) {
            chatActor.state = ChatActorState()
        }
        return chatActor.state
    }

    /*
     功能：处理发送世界聊天消息，写入内存环形历史并异步广播至全部在线 Game 节点。
     */
    fun handleSendWorldChat(
        chatActor: ChatActor,
        ask: CenterSendWorldChatAsk,
    ): CenterSendWorldChatAnswer {
        val content = ask.content.trim()
        if (content.isEmpty()) {
            return CenterSendWorldChatAnswer.newBuilder().setCode(ErrorCode.ChatContentEmpty).build()
        }
        if (content.length > ChatConfigModule.chatMaxContentLen) {
            return CenterSendWorldChatAnswer.newBuilder().setCode(ErrorCode.ChatContentTooLong).build()
        }

        val state = ensureState(chatActor)
        val chatMessage = ChatMessage.newBuilder()
            .setMsgUid(idService.newChatId())
            .setChannel(ChatChannel.ChatWorld)
            .setSenderId(ask.senderId)
            .setSenderName(ask.senderName)
            .setTargetId(0L)
            .setContent(content)
            .setTimestamp(GameClock.nowMillis())
            .setSectorId(ask.sectorId)
            .build()

        state.worldMessageQueue.addLast(chatMessage)
        val historyLimit = ChatConfigModule.chatHistoryLimit
        while (state.worldMessageQueue.size > historyLimit) {
            state.worldMessageQueue.removeFirst()
        }

        val push = ChatMessagePush.newBuilder().setMessage(chatMessage).build()
        val broadcastAsk = GameBroadcastAsk.newBuilder()
            .setMsgId(ClientMsgProtocol.resolveOutboundMsgId(push))
            .setBody(push.toByteString())
            .build()
        Cluster.postAllGame { stub ->
            stub.broadcastOnline(broadcastAsk)
        }

        return CenterSendWorldChatAnswer.newBuilder().setCode(ErrorCode.ErrOk).build()
    }

    /*
     功能：查询近期世界聊天历史列表（按时间升序返回）。
     */
    fun handleQueryWorldChatHistory(
        chatActor: ChatActor,
        ask: CenterQueryWorldChatHistoryAsk,
    ): CenterQueryWorldChatHistoryAnswer {
        val state = ensureState(chatActor)
        val historyResp = ChatHistoryResp.newBuilder()
            .setCode(ErrorCode.ErrOk)
            .setChannel(ChatChannel.ChatWorld)
            .addAllMessages(state.worldMessageQueue)
            .build()
        return CenterQueryWorldChatHistoryAnswer.newBuilder()
            .setHistory(historyResp)
            .build()
    }
}
