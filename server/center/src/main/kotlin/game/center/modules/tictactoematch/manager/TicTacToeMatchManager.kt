package game.center.modules.tictactoematch.manager

import game.center.modules.tictactoematch.actor.TicTacToeMatchActor
import game.center.modules.tictactoematch.actor.TicTacToeMatchActorState
import game.center.modules.tictactoematch.model.MatchQueueEntry
import game.center.modules.tictactoeroommgr.TicTacToeRoomMgrService
import game.common.modules.id.IdService
import game.common.nacos.NacosServiceDiscovery
import game.common.nacos.NodeId
import game.common.nacos.NodeKind
import game.common.rpc.Cluster
import game.common.service.IService
import game.common.service.SingletonFactory
import game.proto.ErrorCode
import game.proto.TicTacToePiece
import game.rpc.proto.CenterQueryTicTacToeRoomAsk
import game.rpc.proto.CenterRegisterTicTacToeRoomAsk
import game.rpc.proto.CenterTicTacToeMatchCancelAnswer
import game.rpc.proto.CenterTicTacToeMatchCancelAsk
import game.rpc.proto.CenterTicTacToeMatchStartAnswer
import game.rpc.proto.CenterTicTacToeMatchStartAsk
import game.rpc.proto.GameTicTacToeMatchSuccessAsk
import game.rpc.proto.RoomTicTacToeCreateAsk
import io.github.oshai.kotlinlogging.KotlinLogging
import kotlin.random.Random

private val logger = KotlinLogging.logger {}

/*
 功能：井字棋全局 FIFO 匹配队列管理器，凑满 2 人后立即轮询分配 Room 建房、登记路由并异步通知双方 Game。
 */
class TicTacToeMatchManager : IService {
    private val ticTacToeRoomMgrService: TicTacToeRoomMgrService
        get() = SingletonFactory.getInst(TicTacToeRoomMgrService::class.java)

    private val idService: IdService
        get() = SingletonFactory.getInst(IdService::class.java)

    private fun ensureState(ticTacToeMatchActor: TicTacToeMatchActor): TicTacToeMatchActorState {
        if (!ticTacToeMatchActor.hasState()) {
            ticTacToeMatchActor.state = TicTacToeMatchActorState()
        }
        return ticTacToeMatchActor.state
    }

    /*
     功能：将玩家加入全局匹配队列；若队列满 2 人则立即撮合并分配 Room 建房。
     */
    suspend fun handleMatchStart(
        ticTacToeMatchActor: TicTacToeMatchActor,
        ask: CenterTicTacToeMatchStartAsk,
    ): CenterTicTacToeMatchStartAnswer {
        val state = ensureState(ticTacToeMatchActor)
        if (state.playerId2QueueEntryMap.containsKey(ask.playerId)) {
            return CenterTicTacToeMatchStartAnswer.newBuilder()
                .setCode(ErrorCode.TicTacToeAlreadyMatching)
                .build()
        }

        val roomCheck = ticTacToeRoomMgrService.callQueryRoom(
            CenterQueryTicTacToeRoomAsk.newBuilder().setPlayerId(ask.playerId).build(),
        )
        if (roomCheck.inRoom) {
            return CenterTicTacToeMatchStartAnswer.newBuilder()
                .setCode(ErrorCode.TicTacToeAlreadyInRoom)
                .build()
        }

        state.playerId2QueueEntryMap[ask.playerId] = MatchQueueEntry(
            playerId = ask.playerId,
            nickname = ask.nickname,
            gameNodeId = ask.gameNodeId,
        )

        if (state.playerId2QueueEntryMap.size >= 2) {
            val iterator = state.playerId2QueueEntryMap.entries.iterator()
            val firstEntry = iterator.next().value
            iterator.remove()
            val secondEntry = iterator.next().value
            iterator.remove()
            tryCreateMatchedRoom(state, firstEntry, secondEntry)
        }

        return CenterTicTacToeMatchStartAnswer.newBuilder().setCode(ErrorCode.ErrOk).build()
    }

    /*
     功能：从匹配队列移除指定玩家（取消匹配或玩家掉线时调用）。
     */
    fun handleMatchCancel(
        ticTacToeMatchActor: TicTacToeMatchActor,
        ask: CenterTicTacToeMatchCancelAsk,
    ): CenterTicTacToeMatchCancelAnswer {
        val state = ensureState(ticTacToeMatchActor)
        val removedEntry = state.playerId2QueueEntryMap.remove(ask.playerId)
        val code = if (removedEntry != null) {
            ErrorCode.ErrOk
        } else {
            ErrorCode.TicTacToeNotMatching
        }
        return CenterTicTacToeMatchCancelAnswer.newBuilder()
            .setCode(code)
            .setRemoved(removedEntry != null)
            .build()
    }

    private suspend fun tryCreateMatchedRoom(
        state: TicTacToeMatchActorState,
        firstEntry: MatchQueueEntry,
        secondEntry: MatchQueueEntry,
    ) {
        val targetRoomNode = NacosServiceDiscovery.chooseRoundRobin(NodeKind.room)
        if (targetRoomNode == null) {
            logger.warn { "无可用 Room 节点，将匹配玩家放回队列: p1=${firstEntry.playerId}, p2=${secondEntry.playerId}" }
            state.playerId2QueueEntryMap[firstEntry.playerId] = firstEntry
            state.playerId2QueueEntryMap[secondEntry.playerId] = secondEntry
            return
        }

        val roomId = idService.newTicTacToeRoomId()
        val (xEntry, oEntry) = if (Random.nextBoolean()) {
            firstEntry to secondEntry
        } else {
            secondEntry to firstEntry
        }

        val createAnswer = Cluster.callTicTacToeRoom(targetRoomNode.nodeId) { stub ->
            stub.createRoom(
                RoomTicTacToeCreateAsk.newBuilder()
                    .setRoomId(roomId)
                    .setXPlayerId(xEntry.playerId)
                    .setXNickname(xEntry.nickname)
                    .setXGameNodeId(xEntry.gameNodeId)
                    .setOPlayerId(oEntry.playerId)
                    .setONickname(oEntry.nickname)
                    .setOGameNodeId(oEntry.gameNodeId)
                    .build(),
            )
        }
        if (createAnswer == null || !createAnswer.ok) {
            logger.error { "通知 Room 创建井字棋房间失败，将玩家放回队列: roomId=$roomId, roomNode=${targetRoomNode.nodeId}" }
            state.playerId2QueueEntryMap[firstEntry.playerId] = firstEntry
            state.playerId2QueueEntryMap[secondEntry.playerId] = secondEntry
            return
        }

        val registerAnswer = ticTacToeRoomMgrService.callRegisterRoom(
            CenterRegisterTicTacToeRoomAsk.newBuilder()
                .setRoomId(roomId)
                .setRoomNodeId(targetRoomNode.nodeId.id)
                .setXPlayerId(xEntry.playerId)
                .setOPlayerId(oEntry.playerId)
                .build(),
        )
        if (!registerAnswer.ok) {
            logger.error { "登记井字棋房间路由失败: roomId=$roomId" }
        }

        // 异步通知双方 Game 绑定房间并推送 MatchSuccessPush，避免与 Game.PlayerActor 形成同步重入死锁
        postMatchSuccessToGame(xEntry, oEntry, roomId, targetRoomNode.nodeId.id, TicTacToePiece.PieceX)
        postMatchSuccessToGame(oEntry, xEntry, roomId, targetRoomNode.nodeId.id, TicTacToePiece.PieceO)
        logger.info {
            "井字棋匹配撮合成功: roomId=$roomId, roomNode=${targetRoomNode.nodeId.id}, x=${xEntry.playerId}, o=${oEntry.playerId}"
        }
    }

    private fun postMatchSuccessToGame(
        selfEntry: MatchQueueEntry,
        opponentEntry: MatchQueueEntry,
        roomId: Long,
        roomNodeId: Int,
        myPiece: TicTacToePiece,
    ) {
        Cluster.postGame(NodeId(selfEntry.gameNodeId)) { stub ->
            stub.notifyTicTacToeMatchSuccess(
                GameTicTacToeMatchSuccessAsk.newBuilder()
                    .setPlayerId(selfEntry.playerId)
                    .setRoomId(roomId)
                    .setRoomNodeId(roomNodeId)
                    .setOpponentId(opponentEntry.playerId)
                    .setOpponentName(opponentEntry.nickname)
                    .setMyPiece(myPiece)
                    .build(),
            )
        }
    }
}
