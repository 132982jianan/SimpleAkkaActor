package game.center.modules.actorHandler

import game.center.modules.chat.ChatService
import game.center.modules.chat.actor.ChatActorId
import game.center.modules.chat.actor.ChatActorState
import game.common.actor.ActorManagerService
import game.common.service.IActorHandler
import game.common.service.SingletonFactory
import game.rpc.proto.CenterQueryWorldChatHistoryAnswer
import game.rpc.proto.CenterQueryWorldChatHistoryAsk
import game.rpc.proto.CenterSendWorldChatAnswer
import game.rpc.proto.CenterSendWorldChatAsk

/*
 功能：ChatActor 的 Akka 邮箱 Protobuf 消息注册入口。
 */
class ChatActorHandler : IActorHandler {
    private val actorManagerService: ActorManagerService
        get() = SingletonFactory.getInst(ActorManagerService::class.java)

    private val chatService: ChatService
        get() = SingletonFactory.getInst(ChatService::class.java)

    /*
     功能：向 ActorManagerService 注册世界聊天 Actor 的全部 Protobuf 处理器。
     */
    override fun registerHandlers() {
        actorManagerService.serve<ChatActorId, ChatActorState> {
            // ****************** 非玩家请求 ******************

            // 功能：（Game.PlayerActor -> Center.ChatActor）发送世界聊天并广播全服
            protoRequestSpawn<CenterSendWorldChatAsk, CenterSendWorldChatAnswer> { actor ->
                chatService.handleSendWorldChat(actor, this)
            }

            // 功能：（Game.PlayerActor -> Center.ChatActor）查询近期世界聊天记录
            protoRequestSpawn<CenterQueryWorldChatHistoryAsk, CenterQueryWorldChatHistoryAnswer> { actor ->
                chatService.handleQueryWorldChatHistory(actor, this)
            }
        }
    }
}
