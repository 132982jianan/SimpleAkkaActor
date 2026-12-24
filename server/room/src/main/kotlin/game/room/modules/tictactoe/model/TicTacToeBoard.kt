package game.room.modules.tictactoe.model

import game.proto.ChatMessage
import game.proto.TicTacToeGameOverReason
import game.proto.TicTacToePiece
import game.proto.TicTacToePlayerInfo
import game.proto.TicTacToeRoomSnapshotPush

/*
 功能：井字棋 3×3 纯内存权威棋盘状态机，负责落子校验、三连胜负判定、求和/认输状态、在线态与房内近 50 条聊天缓存。
 */
class TicTacToeBoard(
    val roomId: Long,
    val xPlayerId: Long,
    var xNickname: String,
    var xGameNodeId: Int,
    val oPlayerId: Long,
    var oNickname: String,
    var oGameNodeId: Int,
    val startedAtMillis: Long,
) {
    companion object {
        private val WIN_LINES: List<List<Int>> = listOf(
            listOf(0, 1, 2),
            listOf(3, 4, 5),
            listOf(6, 7, 8),
            listOf(0, 3, 6),
            listOf(1, 4, 7),
            listOf(2, 5, 8),
            listOf(0, 4, 8),
            listOf(2, 4, 6),
        )
    }

    val cells: IntArray = IntArray(9) { 0 }
    var currentTurn: TicTacToePiece = TicTacToePiece.PieceX
    var moveCount: Int = 0
    var lastMoveIndex: Int = -1
    var drawOfferPlayerId: Long = 0L
    var xOnline: Boolean = true
    var oOnline: Boolean = true
    var finished: Boolean = false
    val roomChatHistory: ArrayDeque<ChatMessage> = ArrayDeque()

    /*
     功能：判断指定玩家是否属于本局对弈双方。
     */
    fun containsPlayer(playerId: Long): Boolean {
        return playerId == xPlayerId || playerId == oPlayerId
    }

    /*
     功能：获取指定玩家执子颜色。
     */
    fun pieceOf(playerId: Long): TicTacToePiece {
        return when (playerId) {
            xPlayerId -> TicTacToePiece.PieceX
            oPlayerId -> TicTacToePiece.PieceO
            else -> TicTacToePiece.PieceNone
        }
    }

    /*
     功能：获取对手玩家 ID。
     */
    fun opponentOf(playerId: Long): Long {
        return if (playerId == xPlayerId) {
            oPlayerId
        } else {
            xPlayerId
        }
    }

    /*
     功能：获取玩家昵称。
     */
    fun nicknameOf(playerId: Long): String {
        return if (playerId == xPlayerId) {
            xNickname
        } else {
            oNickname
        }
    }

    /*
     功能：获取指定玩家当前所在 Game 节点 ID。
     */
    fun gameNodeIdOf(playerId: Long): Int {
        return if (playerId == xPlayerId) {
            xGameNodeId
        } else {
            oGameNodeId
        }
    }

    /*
     功能：更新指定玩家在线状态，重连时同步刷新昵称与最新 Game 节点 ID。
     */
    fun updateOnline(playerId: Long, online: Boolean, newNickname: String? = null, newGameNodeId: Int? = null) {
        if (playerId == xPlayerId) {
            xOnline = online
            if (!newNickname.isNullOrBlank()) {
                xNickname = newNickname
            }
            if (newGameNodeId != null && newGameNodeId > 0) {
                xGameNodeId = newGameNodeId
            }
        } else if (playerId == oPlayerId) {
            oOnline = online
            if (!newNickname.isNullOrBlank()) {
                oNickname = newNickname
            }
            if (newGameNodeId != null && newGameNodeId > 0) {
                oGameNodeId = newGameNodeId
            }
        }
    }

    /*
     功能：在棋盘上执行一步合法落子，并判定是否达成三连获胜或满盘和棋。
     */
    fun applyMove(index: Int, piece: TicTacToePiece): Pair<TicTacToeGameOverReason?, List<Int>> {
        cells[index] = piece.number
        moveCount += 1
        lastMoveIndex = index
        drawOfferPlayerId = 0L

        for (line in WIN_LINES) {
            if (cells[line[0]] == piece.number && cells[line[1]] == piece.number && cells[line[2]] == piece.number) {
                finished = true
                currentTurn = TicTacToePiece.PieceNone
                return TicTacToeGameOverReason.ReasonThreeInRow to line
            }
        }

        if (moveCount >= 9) {
            finished = true
            currentTurn = TicTacToePiece.PieceNone
            return TicTacToeGameOverReason.ReasonBoardFull to emptyList()
        }

        currentTurn = if (piece == TicTacToePiece.PieceX) {
            TicTacToePiece.PieceO
        } else {
            TicTacToePiece.PieceX
        }
        return null to emptyList()
    }

    /*
     功能：追加一条房间聊天并按配置上限裁剪旧记录。
     */
    fun appendChat(message: ChatMessage, maxHistory: Int) {
        roomChatHistory.addLast(message)
        while (roomChatHistory.size > maxHistory) {
            roomChatHistory.removeFirst()
        }
    }

    /*
     功能：构建发送给客户端的全量棋盘快照推送包（开局与断线重连共用）。
     */
    fun buildSnapshotPush(): TicTacToeRoomSnapshotPush {
        return TicTacToeRoomSnapshotPush.newBuilder()
            .setRoomId(roomId)
            .setXPlayer(
                TicTacToePlayerInfo.newBuilder()
                    .setPlayerId(xPlayerId)
                    .setNickname(xNickname)
                    .setPiece(TicTacToePiece.PieceX)
                    .setOnline(xOnline)
                    .build(),
            )
            .setOPlayer(
                TicTacToePlayerInfo.newBuilder()
                    .setPlayerId(oPlayerId)
                    .setNickname(oNickname)
                    .setPiece(TicTacToePiece.PieceO)
                    .setOnline(oOnline)
                    .build(),
            )
            .addAllBoard(cells.asList())
            .setCurrentTurn(currentTurn)
            .setMoveCount(moveCount)
            .setLastMoveIndex(lastMoveIndex)
            .setDrawOfferPlayerId(drawOfferPlayerId)
            .addAllRoomMessages(roomChatHistory)
            .setStartedAtMillis(startedAtMillis)
            .build()
    }
}
