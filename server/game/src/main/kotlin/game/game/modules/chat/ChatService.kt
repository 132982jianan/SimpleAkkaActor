package game.game.modules.chat

import game.common.service.IService
import game.common.service.SingletonFactory
import game.game.modules.chat.manager.ChatManager
import game.game.modules.player.actor.PlayerActor
import game.proto.ChatHistoryReq
import game.proto.ChatSendReq

/*
 功能：Game 聊天领域唯一对外服务入口。
 */
class ChatService : IService {
    private val chatManager: ChatManager
        get() = SingletonFactory.getInst(ChatManager::class.java)

    /*
     功能：处理客户端发送聊天消息请求。
     */
    suspend fun handleChatSend(playerActor: PlayerActor, request: ChatSendReq) {
        chatManager.handleChatSend(playerActor, request)
    }

    /*
     功能：处理客户端查询聊天历史请求。
     */
    suspend fun handleChatHistory(playerActor: PlayerActor, request: ChatHistoryReq) {
        chatManager.handleChatHistory(playerActor, request)
    }
}
