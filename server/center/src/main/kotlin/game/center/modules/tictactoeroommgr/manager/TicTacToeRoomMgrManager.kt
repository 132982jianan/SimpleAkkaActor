package game.center.modules.tictactoeroommgr.manager

import game.center.modules.tictactoeroommgr.actor.TicTacToeRoomMgrActor
import game.center.modules.tictactoeroommgr.actor.TicTacToeRoomMgrActorState
import game.center.modules.tictactoeroommgr.model.RoomRouteEntry
import game.common.service.IService
import game.rpc.proto.CenterQueryTicTacToeRoomAnswer
import game.rpc.proto.CenterQueryTicTacToeRoomAsk
import game.rpc.proto.CenterRegisterTicTacToeRoomAnswer
import game.rpc.proto.CenterRegisterTicTacToeRoomAsk
import game.rpc.proto.CenterRemoveTicTacToeRoomAnswer
import game.rpc.proto.CenterRemoveTicTacToeRoomAsk

/*
 功能：井字棋房间纯内存路由管理器，在 TicTacToeRoomMgrActor 邮箱内串行维护 playerId -> (roomId, roomNodeId)。
 */
class TicTacToeRoomMgrManager : IService {
    private fun ensureState(ticTacToeRoomMgrActor: TicTacToeRoomMgrActor): TicTacToeRoomMgrActorState {
        if (!ticTacToeRoomMgrActor.hasState()) {
            ticTacToeRoomMgrActor.state = TicTacToeRoomMgrActorState()
        }
        return ticTacToeRoomMgrActor.state
    }

    /*
     功能：登记新开局井字棋房间双方路由。
     */
    fun handleRoomMgrRegister(
        ticTacToeRoomMgrActor: TicTacToeRoomMgrActor,
        ask: CenterRegisterTicTacToeRoomAsk,
    ): CenterRegisterTicTacToeRoomAnswer {
        val state = ensureState(ticTacToeRoomMgrActor)
        val entry = RoomRouteEntry(roomId = ask.roomId, roomNodeId = ask.roomNodeId)
        state.playerId2RoomRouteMap[ask.xPlayerId] = entry
        state.playerId2RoomRouteMap[ask.oPlayerId] = entry
        return CenterRegisterTicTacToeRoomAnswer.newBuilder().setOk(true).build()
    }

    /*
     功能：查询指定玩家是否存在未结束的井字棋对局路由。
     */
    fun handleRoomMgrQuery(
        ticTacToeRoomMgrActor: TicTacToeRoomMgrActor,
        ask: CenterQueryTicTacToeRoomAsk,
    ): CenterQueryTicTacToeRoomAnswer {
        val state = ensureState(ticTacToeRoomMgrActor)
        val entry = state.playerId2RoomRouteMap[ask.playerId]
        if (entry == null) {
            return CenterQueryTicTacToeRoomAnswer.newBuilder().setInRoom(false).build()
        }
        return CenterQueryTicTacToeRoomAnswer.newBuilder()
            .setInRoom(true)
            .setRoomId(entry.roomId)
            .setRoomNodeId(entry.roomNodeId)
            .build()
    }

    /*
     功能：房间终局或停服时清理双方在 Center 中的路由映射。
     */
    fun handleRoomMgrRemove(
        ticTacToeRoomMgrActor: TicTacToeRoomMgrActor,
        ask: CenterRemoveTicTacToeRoomAsk,
    ): CenterRemoveTicTacToeRoomAnswer {
        val state = ensureState(ticTacToeRoomMgrActor)
        for (playerId in ask.playerIdsList) {
            val existing = state.playerId2RoomRouteMap[playerId]
            if (existing != null && existing.roomId == ask.roomId) {
                state.playerId2RoomRouteMap.remove(playerId)
            }
        }
        return CenterRemoveTicTacToeRoomAnswer.newBuilder().setOk(true).build()
    }
}
