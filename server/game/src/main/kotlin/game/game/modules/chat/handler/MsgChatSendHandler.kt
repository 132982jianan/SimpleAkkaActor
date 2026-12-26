package game.game.modules.chat.handler

import game.common.service.SingletonFactory
import game.game.clientMessage.handler.AbsPlayerRequestHandler
import game.game.modules.chat.ChatService
import game.game.modules.player.actor.PlayerActor
import game.proto.ChatSendReq

/*
 功能：处理客户端发送聊天消息请求（MsgChatSendReq）。
 */
class MsgChatSendHandler : AbsPlayerRequestHandler<PlayerActor, ChatSendReq>() {
    private val chatService: ChatService
        get() = SingletonFactory.getInst(ChatService::class.java)

    override suspend fun handlePlayerRequest(playerActor: PlayerActor, request: ChatSendReq) {
        chatService.handleChatSend(playerActor, request)
    }
}
