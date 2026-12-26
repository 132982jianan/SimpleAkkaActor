package game.game.modules.chat.manager

import game.common.modules.chat.config.ChatConfigModule
import game.common.modules.event.EventService
import game.common.nacos.NodeId
import game.common.rpc.Cluster
import game.common.service.IService
import game.common.service.SingletonFactory
import game.game.modules.event.model.PlayerSyncModuleDataEventData
import game.game.modules.player.PlayerService
import game.game.modules.player.actor.PlayerActor
import game.proto.ChatChannel
import game.proto.ChatHistoryReq
import game.proto.ChatHistoryResp
import game.proto.ChatSendReq
import game.proto.ChatSendResp
import game.proto.ErrorCode
import game.proto.WorldChatHistoryPush
import game.rpc.proto.CenterQueryWorldChatHistoryAsk
import game.rpc.proto.CenterSendWorldChatAsk
import game.rpc.proto.RoomTicTacToeChatAsk

/*
 功能：Game 聊天业务逻辑管理器，按频道将世界聊天路由至 Center、房间聊天路由至 Room，并在登录时同步世界聊天历史。
 */
class ChatManager : IService {
    private val eventService: EventService
        get() = SingletonFactory.getInst(EventService::class.java)

    private val playerService: PlayerService
        get() = SingletonFactory.getInst(PlayerService::class.java)

    override fun onInit() {
        eventService.register(PlayerSyncModuleDataEventData::class.java, this) { event ->
            if (event.login) {
                syncWorldChatHistoryOnLogin(event.playerActor)
            }
        }
    }

    /*
     功能：处理客户端发送聊天消息请求（支持世界大厅频道与对局房间频道）。
     */
    suspend fun handleChatSend(playerActor: PlayerActor, request: ChatSendReq) {
        val state = playerActor.state
        val content = request.content.trim()
        if (content.isEmpty()) {
            playerService.sendToPlayer(playerActor, ChatSendResp.newBuilder().setCode(ErrorCode.ChatContentEmpty).build())
            return
        }
        if (content.length > ChatConfigModule.chatMaxContentLen) {
            playerService.sendToPlayer(playerActor, ChatSendResp.newBuilder().setCode(ErrorCode.ChatContentTooLong).build())
            return
        }

        val code = when (request.channel) {
            ChatChannel.ChatWorld -> {
                val answer = Cluster.callCenter { stub ->
                    stub.sendWorldChat(
                        CenterSendWorldChatAsk.newBuilder()
                            .setSenderId(state.playerId)
                            .setSenderName(state.dbPlayer.nickname)
                            .setSectorId(state.dbPlayer.sectorId)
                            .setContent(content)
                            .build(),
                    )
                }
                answer?.code ?: ErrorCode.ErrServiceUnavailable
            }

            ChatChannel.ChatRoom -> {
                if (!state.isInRoom()) {
                    ErrorCode.ChatNotInRoom
                } else {
                    val answer = Cluster.callTicTacToeRoom(NodeId(state.activeRoomNodeId)) { stub ->
                        stub.sendRoomChat(
                            RoomTicTacToeChatAsk.newBuilder()
                                .setRoomId(state.activeRoomId)
                                .setSenderId(state.playerId)
                                .setSenderName(state.dbPlayer.nickname)
                                .setSectorId(state.dbPlayer.sectorId)
                                .setContent(content)
                                .build(),
                        )
                    }
                    answer?.code ?: ErrorCode.ErrServiceUnavailable
                }
            }

            else -> ErrorCode.ChatChannelInvalid
        }

        playerService.sendToPlayer(playerActor, ChatSendResp.newBuilder().setCode(code).build())
    }

    /*
     功能：处理客户端查询聊天历史记录请求。
     */
    suspend fun handleChatHistory(playerActor: PlayerActor, request: ChatHistoryReq) {
        val state = playerActor.state
        if (request.channel != ChatChannel.ChatWorld) {
            playerService.sendToPlayer(
                playerActor,
                ChatHistoryResp.newBuilder()
                    .setCode(ErrorCode.ChatChannelInvalid)
                    .setChannel(request.channel)
                    .build(),
            )
            return
        }

        val answer = Cluster.callCenter { stub ->
            stub.queryWorldChatHistory(
                CenterQueryWorldChatHistoryAsk.newBuilder().setPlayerId(state.playerId).build(),
            )
        }
        val resp = answer?.history ?: ChatHistoryResp.newBuilder()
            .setCode(ErrorCode.ErrServiceUnavailable)
            .setChannel(ChatChannel.ChatWorld)
            .build()
        playerService.sendToPlayer(playerActor, resp)
    }

    private suspend fun syncWorldChatHistoryOnLogin(playerActor: PlayerActor) {
        val state = playerActor.state
        val answer = Cluster.callCenter { stub ->
            stub.queryWorldChatHistory(
                CenterQueryWorldChatHistoryAsk.newBuilder().setPlayerId(state.playerId).build(),
            )
        } ?: return
        playerService.sendToPlayer(
            playerActor,
            WorldChatHistoryPush.newBuilder().setHistory(answer.history).build(),
        )
    }
}
