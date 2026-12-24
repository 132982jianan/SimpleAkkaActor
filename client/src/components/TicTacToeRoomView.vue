<template>
  <div class="room-shell">
    <header class="room-topbar">
      <div>
        <h2>井字棋实时对局</h2>
        <span class="room-sub">房间号：{{ store.roomId }} · 已落子 {{ store.moveCount }} 步</span>
      </div>
      <div class="turn-banner" :class="{ active: store.isMyTurn }">
        <template v-if="store.gameOver">对局已结束</template>
        <template v-else-if="store.isMyTurn">轮到你落子（{{ myPieceLabel }}）</template>
        <template v-else>等待对手思考（{{ currentTurnLabel }} 回合）</template>
      </div>
    </header>

    <div v-if="store.incomingDrawOffer" class="draw-banner">
      <span>对手 <strong>{{ store.drawOfferFromName }}</strong> 向你发起求和，是否同意和棋？</span>
      <div class="draw-actions">
        <button class="btn-accept" @click="store.respondDraw(true)">同意和棋</button>
        <button class="btn-reject" @click="store.respondDraw(false)">拒绝继续</button>
      </div>
    </div>

    <main class="room-grid">
      <section class="board-panel">
        <div class="players-row">
          <div
            class="seat-card"
            :class="{
              active: !store.gameOver && store.currentTurn === 1,
              me: store.xPlayer?.playerId === store.player?.playerId,
            }"
          >
            <span class="piece-badge x">X</span>
            <div class="seat-info">
              <div class="seat-name">
                {{ store.xPlayer?.nickname || '先手 X' }}
                <small v-if="store.xPlayer?.playerId === store.player?.playerId">(我)</small>
              </div>
              <span class="status-dot" :class="{ off: !store.xPlayer?.online }">
                {{ store.xPlayer?.online ? '在线' : '已掉线（等待重连）' }}
              </span>
            </div>
          </div>

          <div
            class="seat-card"
            :class="{
              active: !store.gameOver && store.currentTurn === 2,
              me: store.oPlayer?.playerId === store.player?.playerId,
            }"
          >
            <span class="piece-badge o">O</span>
            <div class="seat-info">
              <div class="seat-name">
                {{ store.oPlayer?.nickname || '后手 O' }}
                <small v-if="store.oPlayer?.playerId === store.player?.playerId">(我)</small>
              </div>
              <span class="status-dot" :class="{ off: !store.oPlayer?.online }">
                {{ store.oPlayer?.online ? '在线' : '已掉线（等待重连）' }}
              </span>
            </div>
          </div>
        </div>

        <div class="board-3x3">
          <button
            v-for="(cell, idx) in store.board"
            :key="idx"
            class="cell"
            :class="{
              clickable: store.isMyTurn && cell === 0 && !store.gameOver,
              last: store.lastMoveIndex === idx,
              winCell: isWinningCell(idx),
              pieceX: cell === 1,
              pieceO: cell === 2,
            }"
            :disabled="!store.isMyTurn || cell !== 0 || !!store.gameOver"
            @click="store.makeMove(idx)"
          >
            <span v-if="cell === 1">X</span>
            <span v-else-if="cell === 2">O</span>
          </button>
        </div>

        <div class="action-bar">
          <template v-if="!store.gameOver">
            <button
              class="btn-secondary"
              :disabled="store.drawOfferPlayerId !== '0'"
              @click="store.offerDraw()"
            >
              {{ store.drawOfferPlayerId === store.player?.playerId ? '求和等待回应中...' : '发起求和' }}
            </button>
            <button class="btn-danger" @click="onResign">主动认输</button>
          </template>
          <template v-else>
            <button class="btn-primary" @click="store.backToLobby()">返回游艺大厅</button>
          </template>
        </div>
      </section>

      <aside class="room-chat">
        <div class="chat-head">
          <h3>对局房间聊天</h3>
          <span>{{ store.roomMessages.length }} 条</span>
        </div>

        <div ref="roomChatEl" class="chat-list">
          <div v-if="store.roomMessages.length === 0" class="empty">房间内暂无聊天消息</div>
          <div
            v-for="msg in store.roomMessages"
            :key="msg.msgUid"
            class="chat-item"
            :class="{ mine: msg.senderId === store.player?.playerId }"
          >
            <div class="meta">
              <strong>{{ msg.senderName }}</strong>
              <span>{{ formatClock(msg.timestamp) }}</span>
            </div>
            <div class="text">{{ msg.content }}</div>
          </div>
        </div>

        <form class="chat-form" @submit.prevent="onSendRoomChat">
          <input
            v-model="chatText"
            type="text"
            maxlength="200"
            :disabled="!!store.gameOver"
            placeholder="发送房间聊天..."
          />
          <button type="submit" :disabled="!!store.gameOver || !chatText.trim()">发送</button>
        </form>
      </aside>
    </main>

    <div v-if="store.gameOver" class="gameover-overlay">
      <div class="gameover-modal">
        <div class="gameover-badge" :class="gameOverBadgeClass">{{ gameOverTitle }}</div>
        <p class="gameover-desc">{{ gameOverReasonText }} · 共 {{ store.gameOver.totalMoves }} 步</p>
        <div class="modal-actions">
          <button class="btn-primary" @click="store.backToLobby()">返回游艺大厅</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { proto } from '../proto/game_proto'
import { useGameStore } from '../stores/game'

const store = useGameStore()
const chatText = ref('')
const roomChatEl = ref<HTMLElement | null>(null)

const myPieceLabel = computed(() => (store.myPiece === proto.TicTacToePiece.PieceX ? 'X' : 'O'))
const currentTurnLabel = computed(() => (store.currentTurn === proto.TicTacToePiece.PieceX ? 'X' : 'O'))

const gameOverTitle = computed(() => {
  const over = store.gameOver
  if (!over) {
    return ''
  }
  if (over.winnerPlayerId === '0') {
    return '握手言和'
  }
  return over.winnerPlayerId === store.player?.playerId ? '恭喜获胜！' : '惜败一局'
})

const gameOverBadgeClass = computed(() => {
  const over = store.gameOver
  if (!over || over.winnerPlayerId === '0') {
    return 'draw'
  }
  return over.winnerPlayerId === store.player?.playerId ? 'win' : 'loss'
})

const gameOverReasonText = computed(() => {
  switch (store.gameOver?.reason) {
    case proto.TicTacToeGameOverReason.ReasonThreeInRow:
      return '三子连线制胜'
    case proto.TicTacToeGameOverReason.ReasonBoardFull:
      return '九宫满盘平局'
    case proto.TicTacToeGameOverReason.ReasonResign:
      return '对手/己方主动认输'
    case proto.TicTacToeGameOverReason.ReasonDrawAgreed:
      return '双方同意协议和棋'
    default:
      return '本局已结束'
  }
})

watch(
  () => store.roomMessages.length,
  async () => {
    await nextTick()
    if (roomChatEl.value) {
      roomChatEl.value.scrollTop = roomChatEl.value.scrollHeight
    }
  },
)

function isWinningCell(index: number): boolean {
  return Boolean(store.gameOver?.winningLine.includes(index))
}

function onResign() {
  if (window.confirm('确定要主动认输吗？')) {
    store.resign()
  }
}

function onSendRoomChat() {
  if (!chatText.value.trim()) {
    return
  }
  store.sendChat(proto.ChatChannel.ChatRoom, chatText.value)
  chatText.value = ''
}

function formatClock(ms: number): string {
  return ms ? new Date(ms).toLocaleTimeString('zh-CN', { hour12: false }) : ''
}
</script>

<style scoped>
.room-shell {
  max-width: 1100px;
  margin: 0 auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.room-topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  background: rgba(17, 24, 39, 0.9);
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 16px;
  padding: 16px 22px;
}

.room-topbar h2 {
  margin: 0;
  font-size: 20px;
}

.room-sub {
  font-size: 12px;
  color: #94a3b8;
}

.turn-banner {
  padding: 8px 16px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 700;
  background: rgba(30, 41, 59, 0.9);
  color: #cbd5e1;
}

.turn-banner.active {
  background: rgba(56, 189, 248, 0.2);
  color: #38bdf8;
  border: 1px solid rgba(56, 189, 248, 0.45);
}

.draw-banner {
  background: rgba(251, 191, 36, 0.14);
  border: 1px solid rgba(251, 191, 36, 0.45);
  border-radius: 14px;
  padding: 12px 18px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.draw-actions {
  display: flex;
  gap: 10px;
}

.btn-accept {
  border: none;
  border-radius: 8px;
  padding: 7px 14px;
  background: #4ade80;
  color: #0f172a;
  font-weight: 700;
  cursor: pointer;
}

.btn-reject {
  border: 1px solid rgba(148, 163, 184, 0.4);
  border-radius: 8px;
  padding: 7px 14px;
  background: transparent;
  color: #e2e8f0;
  cursor: pointer;
}

.room-grid {
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  gap: 20px;
}

@media (max-width: 900px) {
  .room-grid {
    grid-template-columns: 1fr;
  }
}

.board-panel,
.room-chat {
  background: rgba(17, 24, 39, 0.9);
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 18px;
  padding: 22px;
}

.players-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 22px;
}

.seat-card {
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(15, 23, 42, 0.8);
  border: 2px solid transparent;
  border-radius: 14px;
  padding: 12px 14px;
}

.seat-card.active {
  border-color: #38bdf8;
  box-shadow: 0 0 18px rgba(56, 189, 248, 0.22);
}

.piece-badge {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  font-size: 20px;
  font-weight: 900;
  background: #1e293b;
}

.piece-badge.x {
  color: #38bdf8;
}

.piece-badge.o {
  color: #fb7185;
}

.seat-name {
  font-weight: 700;
  font-size: 15px;
}

.seat-name small {
  color: #38bdf8;
  font-weight: 500;
}

.status-dot {
  font-size: 12px;
  color: #4ade80;
}

.status-dot.off {
  color: #fb7185;
}

.board-3x3 {
  width: min(360px, 100%);
  aspect-ratio: 1;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(3, 1fr);
  gap: 12px;
}

.cell {
  background: #0f172a;
  border: 2px solid rgba(148, 163, 184, 0.22);
  border-radius: 16px;
  font-size: 56px;
  font-weight: 900;
  display: grid;
  place-items: center;
  cursor: default;
  transition: transform 0.12s, border-color 0.15s, background 0.15s;
}

.cell.clickable {
  cursor: pointer;
}

.cell.clickable:hover {
  border-color: #38bdf8;
  background: rgba(56, 189, 248, 0.08);
  transform: scale(1.02);
}

.cell.pieceX {
  color: #38bdf8;
}

.cell.pieceO {
  color: #fb7185;
}

.cell.last {
  border-color: rgba(251, 191, 36, 0.75);
}

.cell.winCell {
  background: rgba(74, 222, 128, 0.2);
  border-color: #4ade80;
}

.action-bar {
  margin-top: 24px;
  display: flex;
  justify-content: center;
  gap: 14px;
}

.btn-primary {
  border: none;
  border-radius: 12px;
  padding: 11px 24px;
  background: linear-gradient(135deg, #38bdf8, #818cf8);
  color: #0f172a;
  font-weight: 700;
  cursor: pointer;
}

.btn-secondary {
  border: 1px solid rgba(148, 163, 184, 0.35);
  border-radius: 12px;
  padding: 10px 20px;
  background: rgba(30, 41, 59, 0.8);
  color: #e2e8f0;
  cursor: pointer;
}

.btn-secondary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-danger {
  border: 1px solid rgba(251, 113, 133, 0.5);
  border-radius: 12px;
  padding: 10px 20px;
  background: rgba(251, 113, 133, 0.12);
  color: #fda4af;
  cursor: pointer;
}

.room-chat {
  display: flex;
  flex-direction: column;
  height: 540px;
}

.chat-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.chat-head h3 {
  margin: 0;
  font-size: 16px;
}

.chat-head span {
  font-size: 12px;
  color: #94a3b8;
}

.chat-list {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.empty {
  color: #64748b;
  font-size: 13px;
  text-align: center;
  padding: 30px 0;
}

.chat-item {
  background: rgba(15, 23, 42, 0.8);
  border: 1px solid rgba(148, 163, 184, 0.14);
  border-radius: 10px;
  padding: 8px 12px;
}

.chat-item.mine {
  border-color: rgba(56, 189, 248, 0.4);
  background: rgba(14, 116, 144, 0.2);
}

.meta {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #94a3b8;
  margin-bottom: 3px;
}

.text {
  font-size: 14px;
  word-break: break-word;
}

.chat-form {
  margin-top: 12px;
  display: flex;
  gap: 8px;
}

.chat-form input {
  flex: 1;
  background: #0f172a;
  border: 1px solid rgba(148, 163, 184, 0.25);
  border-radius: 10px;
  padding: 10px 12px;
  color: #f8fafc;
  outline: none;
}

.chat-form button {
  border: none;
  border-radius: 10px;
  padding: 0 18px;
  background: #38bdf8;
  color: #0f172a;
  font-weight: 700;
  cursor: pointer;
}

.chat-form button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.gameover-overlay {
  position: fixed;
  inset: 0;
  background: rgba(2, 6, 23, 0.65);
  backdrop-filter: blur(4px);
  display: grid;
  place-items: center;
  z-index: 50;
}

.gameover-modal {
  width: min(380px, 90vw);
  background: #111827;
  border: 1px solid rgba(148, 163, 184, 0.28);
  border-radius: 20px;
  padding: 28px;
  text-align: center;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
}

.gameover-badge {
  font-size: 28px;
  font-weight: 900;
}

.gameover-badge.win {
  color: #4ade80;
}

.gameover-badge.loss {
  color: #fb7185;
}

.gameover-badge.draw {
  color: #fbbf24;
}

.gameover-desc {
  margin: 10px 0 22px;
  color: #94a3b8;
  font-size: 14px;
}

.modal-actions {
  display: flex;
  justify-content: center;
}
</style>
