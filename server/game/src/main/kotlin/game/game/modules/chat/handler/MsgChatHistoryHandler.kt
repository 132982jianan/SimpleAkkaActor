package game.game.modules.chat.handler

import game.common.service.SingletonFactory
import game.game.clientMessage.handler.AbsPlayerRequestHandler
import game.game.modules.chat.ChatService
import game.game.modules.player.actor.PlayerActor
import game.proto.ChatHistoryReq

/*
 功能：处理客户端查询聊天历史记录请求（MsgChatHistoryReq）。
 */
class MsgChatHistoryHandler : AbsPlayerRequestHandler<PlayerActor, ChatHistoryReq>() {
    private val chatService: ChatService
        get() = SingletonFactory.getInst(ChatService::class.java)

    override suspend fun handlePlayerRequest(playerActor: PlayerActor, request: ChatHistoryReq) {
        chatService.handleChatHistory(playerActor, request)
    }
}
