package game.center.modules.chat.actor

import game.common.actor.ActorStateBase
import game.proto.ChatMessage

/*
 功能：Center 世界聊天 Akka Actor 独占内存状态，保存最近 N 条世界聊天记录。
 */
class ChatActorState : ActorStateBase<ChatActorId> {
    val worldMessageQueue: ArrayDeque<ChatMessage> = ArrayDeque()
}
