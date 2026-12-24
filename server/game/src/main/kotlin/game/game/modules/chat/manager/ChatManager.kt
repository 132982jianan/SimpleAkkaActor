package game.game.modules.chat.manager

import game.common.modules.chat.config.ChatConfigModule
import game.common.modules.event.EventService
import game.common.nacos.NodeId
import game.common.rpc.Cluster
import game.common.service.IService
import game.common.service.SingletonFactory
import game.game.modules.event.model.PlayerSyncModuleDataEventData
import game.game.modules.player.PlayerService
import game.game.modules.player.model.Player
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
                syncWorldChatHistoryOnLogin(event.player)
            }
        }
    }

    /*
     功能：处理客户端发送聊天消息请求（支持世界大厅频道与对局房间频道）。
     */
    suspend fun handleChatSend(player: Player, request: ChatSendReq) {
        val content = request.content.trim()
        if (content.isEmpty()) {
            playerService.sendToPlayer(player, ChatSendResp.newBuilder().setCode(ErrorCode.ChatContentEmpty).build())
            return
        }
        if (content.length > ChatConfigModule.chatMaxContentLen) {
            playerService.sendToPlayer(player, ChatSendResp.newBuilder().setCode(ErrorCode.ChatContentTooLong).build())
            return
        }

        val code = when (request.channel) {
            ChatChannel.ChatWorld -> {
                val answer = Cluster.callCenter { stub ->
                    stub.sendWorldChat(
                        CenterSendWorldChatAsk.newBuilder()
                            .setSenderId(player.playerId)
                            .setSenderName(player.dbPlayer.nickname)
                            .setSectorId(player.dbPlayer.sectorId)
                            .setContent(content)
                            .build(),
                    )
                }
                answer?.code ?: ErrorCode.ErrServiceUnavailable
            }

            ChatChannel.ChatRoom -> {
                if (!player.isInRoom()) {
                    ErrorCode.ChatNotInRoom
                } else {
                    val answer = Cluster.callTicTacToeRoom(NodeId(player.activeRoomNodeId)) { stub ->
                        stub.sendRoomChat(
                            RoomTicTacToeChatAsk.newBuilder()
                                .setRoomId(player.activeRoomId)
                                .setSenderId(player.playerId)
                                .setSenderName(player.dbPlayer.nickname)
                                .setSectorId(player.dbPlayer.sectorId)
                                .setContent(content)
                                .build(),
                        )
                    }
                    answer?.code ?: ErrorCode.ErrServiceUnavailable
                }
            }

            else -> ErrorCode.ChatChannelInvalid
        }

        playerService.sendToPlayer(player, ChatSendResp.newBuilder().setCode(code).build())
    }

    /*
     功能：处理客户端查询聊天历史记录请求。
     */
    suspend fun handleChatHistory(player: Player, request: ChatHistoryReq) {
        if (request.channel != ChatChannel.ChatWorld) {
            playerService.sendToPlayer(
                player,
                ChatHistoryResp.newBuilder()
                    .setCode(ErrorCode.ChatChannelInvalid)
                    .setChannel(request.channel)
                    .build(),
            )
            return
        }

        val answer = Cluster.callCenter { stub ->
            stub.queryWorldChatHistory(
                CenterQueryWorldChatHistoryAsk.newBuilder().setPlayerId(player.playerId).build(),
            )
        }
        val resp = answer?.history ?: ChatHistoryResp.newBuilder()
            .setCode(ErrorCode.ErrServiceUnavailable)
            .setChannel(ChatChannel.ChatWorld)
            .build()
        playerService.sendToPlayer(player, resp)
    }

    private suspend fun syncWorldChatHistoryOnLogin(player: Player) {
        val answer = Cluster.callCenter { stub ->
            stub.queryWorldChatHistory(
                CenterQueryWorldChatHistoryAsk.newBuilder().setPlayerId(player.playerId).build(),
            )
        } ?: return
        playerService.sendToPlayer(
            player,
            WorldChatHistoryPush.newBuilder().setHistory(answer.history).build(),
        )
    }
}
