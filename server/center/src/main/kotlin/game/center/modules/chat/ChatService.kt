package game.center.modules.chat

import game.center.modules.chat.actor.ChatActor
import game.center.modules.chat.actor.ChatActorId
import game.center.modules.chat.manager.ChatManager
import game.common.actor.ActorManagerService
import game.common.service.IService
import game.common.service.SingletonFactory
import game.proto.ChatChannel
import game.proto.ChatHistoryResp
import game.proto.ErrorCode
import game.rpc.proto.CenterQueryWorldChatHistoryAnswer
import game.rpc.proto.CenterQueryWorldChatHistoryAsk
import game.rpc.proto.CenterSendWorldChatAnswer
import game.rpc.proto.CenterSendWorldChatAsk

/*
 功能：Center 世界聊天领域唯一对外服务入口。
 */
class ChatService : IService {
    private val actorManagerService: ActorManagerService
        get() = SingletonFactory.getInst(ActorManagerService::class.java)

    private val chatManager: ChatManager
        get() = SingletonFactory.getInst(ChatManager::class.java)

    /*
     功能：向 ChatActor 发起发送世界聊天调用。
     */
    suspend fun callSendWorldChat(ask: CenterSendWorldChatAsk): CenterSendWorldChatAnswer {
        return actorManagerService.callProto(ChatActorId, ask)
            ?: CenterSendWorldChatAnswer.newBuilder().setCode(ErrorCode.ErrServiceUnavailable).build()
    }

    /*
     功能：向 ChatActor 发起查询世界聊天历史调用。
     */
    suspend fun callQueryWorldChatHistory(ask: CenterQueryWorldChatHistoryAsk): CenterQueryWorldChatHistoryAnswer {
        return actorManagerService.callProto(ChatActorId, ask)
            ?: CenterQueryWorldChatHistoryAnswer.newBuilder()
                .setHistory(
                    ChatHistoryResp.newBuilder()
                        .setCode(ErrorCode.ErrOk)
                        .setChannel(ChatChannel.ChatWorld)
                        .build(),
                )
                .build()
    }

    /*
     功能：邮箱内处理世界聊天发送。
     */
    fun handleSendWorldChat(chatActor: ChatActor, ask: CenterSendWorldChatAsk): CenterSendWorldChatAnswer {
        return chatManager.handleSendWorldChat(chatActor, ask)
    }

    /*
     功能：邮箱内处理世界聊天历史查询。
     */
    fun handleQueryWorldChatHistory(
        chatActor: ChatActor,
        ask: CenterQueryWorldChatHistoryAsk,
    ): CenterQueryWorldChatHistoryAnswer {
        return chatManager.handleQueryWorldChatHistory(chatActor, ask)
    }
}
