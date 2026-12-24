package game.room

import game.proto.TicTacToeGameOverReason
import game.proto.TicTacToePiece
import game.room.modules.tictactoe.model.TicTacToeBoard
import org.junit.jupiter.api.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNull
import kotlin.test.assertTrue

/*
 功能：井字棋 3×3 权威棋盘状态机单元测试，验证三连胜负、满盘和棋与在线状态更新。
 */
class TicTacToeBoardTest {
    private fun createBoard(): TicTacToeBoard {
        return TicTacToeBoard(
            roomId = 100L,
            xPlayerId = 1L,
            xNickname = "Alice",
            xGameNodeId = 1,
            oPlayerId = 2L,
            oNickname = "Bob",
            oGameNodeId = 2,
            startedAtMillis = 1_000L,
        )
    }

    @Test
    fun `should detect diagonal win for X`() {
        val board = createBoard()
        assertNull(board.applyMove(0, TicTacToePiece.PieceX).first)
        assertEquals(TicTacToePiece.PieceO, board.currentTurn)
        assertNull(board.applyMove(1, TicTacToePiece.PieceO).first)
        assertNull(board.applyMove(4, TicTacToePiece.PieceX).first)
        assertNull(board.applyMove(2, TicTacToePiece.PieceO).first)

        val (reason, line) = board.applyMove(8, TicTacToePiece.PieceX)
        assertEquals(TicTacToeGameOverReason.ReasonThreeInRow, reason)
        assertEquals(listOf(0, 4, 8), line)
        assertTrue(board.finished)
        assertEquals(TicTacToePiece.PieceNone, board.currentTurn)
    }

    @Test
    fun `should detect full board draw`() {
        val board = createBoard()
        // X O X / X X O / O X O
        val moves = listOf(
            0 to TicTacToePiece.PieceX,
            1 to TicTacToePiece.PieceO,
            2 to TicTacToePiece.PieceX,
            5 to TicTacToePiece.PieceO,
            3 to TicTacToePiece.PieceX,
            6 to TicTacToePiece.PieceO,
            4 to TicTacToePiece.PieceX,
            8 to TicTacToePiece.PieceO,
            7 to TicTacToePiece.PieceX,
        )
        for ((index, move) in moves.withIndex()) {
            val (reason, line) = board.applyMove(move.first, move.second)
            if (index < moves.lastIndex) {
                assertNull(reason)
            } else {
                assertEquals(TicTacToeGameOverReason.ReasonBoardFull, reason)
                assertTrue(line.isEmpty())
                assertTrue(board.finished)
            }
        }
    }

    @Test
    fun `should update online status and gameNodeId on reconnect`() {
        val board = createBoard()
        board.updateOnline(1L, online = false)
        assertFalse(board.xOnline)

        board.updateOnline(1L, online = true, newNickname = "AliceNew", newGameNodeId = 2)
        assertTrue(board.xOnline)
        assertEquals("AliceNew", board.xNickname)
        assertEquals(2, board.xGameNodeId)
    }
}
