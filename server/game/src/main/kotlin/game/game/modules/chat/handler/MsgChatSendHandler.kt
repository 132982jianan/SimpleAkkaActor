package game.game.modules.chat.handler

import game.common.service.SingletonFactory
import game.game.clientMessage.handler.AbsPlayerRequestHandler
import game.game.modules.chat.ChatService
import game.game.modules.player.model.Player
import game.proto.ChatSendReq

/*
 功能：处理客户端发送聊天消息请求（MsgChatSendReq）。
 */
class MsgChatSendHandler : AbsPlayerRequestHandler<Player, ChatSendReq>() {
    private val chatService: ChatService
        get() = SingletonFactory.getInst(ChatService::class.java)

    override suspend fun handlePlayerRequest(owner: Player, request: ChatSendReq) {
        chatService.handleChatSend(owner, request)
    }
}
