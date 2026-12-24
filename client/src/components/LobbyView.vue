<template>
  <div class="lobby-shell">
    <header class="topbar">
      <div class="player-badge">
        <div class="avatar">{{ store.player?.nickname?.slice(0, 1).toUpperCase() || 'P' }}</div>
        <div>
          <div class="name-row">
            <strong>{{ store.player?.nickname }}</strong>
            <span class="tag">ID: {{ store.player?.playerId }}</span>
            <span class="tag">1服</span>
          </div>
          <div class="stats-row">
            <span class="win">胜 {{ store.player?.wins ?? 0 }}</span>
            <span class="loss">负 {{ store.player?.losses ?? 0 }}</span>
            <span class="draw">平 {{ store.player?.draws ?? 0 }}</span>
            <span class="rate">胜率 {{ winRateText }}</span>
          </div>
        </div>
      </div>

      <div class="top-right">
        <div class="clock-pill" title="服务端分布式逻辑时钟（Asia/Shanghai）">
          逻辑时间：{{ formattedServerTime }}
        </div>
        <button class="btn-outline" @click="store.logout()">退出登录</button>
      </div>
    </header>

    <main class="main-grid">
      <section class="left-col">
        <div class="hero-card">
          <div class="hero-header">
            <div>
              <h2>经典井字棋 1v1</h2>
              <p>3×3 实时对弈 · 匹配即开局 · 断线自动恢复棋盘</p>
            </div>
            <div class="mini-board">
              <span class="x">X</span><span></span><span class="o">O</span>
              <span></span><span class="x">X</span><span></span>
              <span class="o">O</span><span></span><span class="x">X</span>
            </div>
          </div>

          <div class="match-area">
            <template v-if="!store.matching">
              <button class="match-btn" @click="store.startMatch()">开始快速匹配</button>
              <span class="match-tip">打开两个浏览器窗口登录不同账号即可秒速开局</span>
            </template>
            <template v-else>
              <div class="matching-status">
                <span class="pulse-dot"></span>
                <span>正在全局匹配队列中寻找对手... 已等待 {{ store.matchElapsedSec }}s</span>
              </div>
              <button class="cancel-btn" @click="store.cancelMatch()">取消匹配</button>
            </template>
          </div>
        </div>

        <div class="records-card">
          <div class="card-head">
            <h3>最近对局历史</h3>
            <button class="btn-sm" @click="store.fetchRecords()" :disabled="store.recordsLoading">
              {{ store.recordsLoading ? '刷新中...' : '刷新记录' }}
            </button>
          </div>

          <div v-if="store.records.length === 0" class="empty">暂无历史对局记录</div>
          <div v-else class="record-list">
            <div v-for="rec in store.records" :key="rec.recordId" class="record-item">
              <div class="rec-main">
                <span class="result-pill" :class="outcomeClass(rec)">{{ outcomeText(rec) }}</span>
                <span class="versus">
                  <strong class="x">X</strong> {{ rec.xNickname }}
                  <span class="vs">vs</span>
                  <strong class="o">O</strong> {{ rec.oNickname }}
                </span>
              </div>
              <div class="rec-meta">
                <span>{{ reasonText(rec.reason) }}</span>
                <span>{{ rec.totalMoves }} 步</span>
                <span>{{ formatTime(rec.endedAtMillis) }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <aside class="chat-card">
        <div class="card-head">
          <h3>世界聊天室</h3>
          <span class="sub">最近 {{ store.worldMessages.length }} 条</span>
        </div>

        <div ref="chatListEl" class="chat-messages">
          <div v-if="store.worldMessages.length === 0" class="empty">还没有世界消息，发一句打个招呼吧~</div>
          <div
            v-for="msg in store.worldMessages"
            :key="msg.msgUid"
            class="chat-line"
            :class="{ mine: msg.senderId === store.player?.playerId }"
          >
            <div class="chat-meta">
              <strong>{{ msg.senderName }}</strong>
              <span>{{ formatClockOnly(msg.timestamp) }}</span>
            </div>
            <div class="chat-text">{{ msg.content }}</div>
          </div>
        </div>

        <form class="chat-input-row" @submit.prevent="onSendWorldChat">
          <input
            v-model="chatInput"
            type="text"
            maxlength="200"
            placeholder="在世界频道发言..."
          />
          <button type="submit" :disabled="!chatInput.trim()">发送</button>
        </form>
      </aside>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { proto } from '../proto/game_proto'
import { IRecordView, useGameStore } from '../stores/game'

const store = useGameStore()
const chatInput = ref('')
const chatListEl = ref<HTMLElement | null>(null)

const winRateText = computed(() => {
  const p = store.player
  if (!p) {
    return '0%'
  }
  const total = p.wins + p.losses + p.draws
  if (total === 0) {
    return '0%'
  }
  return `${Math.round((p.wins / total) * 100)}%`
})

const formattedServerTime = computed(() => {
  if (!store.liveServerTimeMillis) {
    return '-'
  }
  return formatTime(store.liveServerTimeMillis)
})

watch(
  () => store.worldMessages.length,
  async () => {
    await nextTick()
    if (chatListEl.value) {
      chatListEl.value.scrollTop = chatListEl.value.scrollHeight
    }
  },
)

function onSendWorldChat() {
  if (!chatInput.value.trim()) {
    return
  }
  store.sendChat(proto.ChatChannel.ChatWorld, chatInput.value)
  chatInput.value = ''
}

function outcomeText(rec: IRecordView): string {
  if (rec.winnerPlayerId === '0') {
    return '平局'
  }
  return rec.winnerPlayerId === store.player?.playerId ? '胜利' : '失败'
}

function outcomeClass(rec: IRecordView): string {
  if (rec.winnerPlayerId === '0') {
    return 'draw'
  }
  return rec.winnerPlayerId === store.player?.playerId ? 'win' : 'loss'
}

function reasonText(reason: number): string {
  switch (reason) {
    case proto.TicTacToeGameOverReason.ReasonThreeInRow:
      return '三连获胜'
    case proto.TicTacToeGameOverReason.ReasonBoardFull:
      return '满盘和棋'
    case proto.TicTacToeGameOverReason.ReasonResign:
      return '一方认输'
    case proto.TicTacToeGameOverReason.ReasonDrawAgreed:
      return '协议和棋'
    default:
      return '对局结束'
  }
}

function formatTime(ms: number): string {
  if (!ms) {
    return '-'
  }
  return new Date(ms).toLocaleString('zh-CN', { hour12: false })
}

function formatClockOnly(ms: number): string {
  if (!ms) {
    return ''
  }
  return new Date(ms).toLocaleTimeString('zh-CN', { hour12: false })
}
</script>

<style scoped>
.lobby-shell {
  max-width: 1180px;
  margin: 0 auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  background: rgba(17, 24, 39, 0.88);
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 16px;
  padding: 16px 22px;
}

.player-badge {
  display: flex;
  align-items: center;
  gap: 14px;
}

.avatar {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: linear-gradient(135deg, #38bdf8, #6366f1);
  color: #0f172a;
  font-size: 20px;
  font-weight: 800;
  display: grid;
  place-items: center;
}

.name-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
}

.tag {
  font-size: 12px;
  color: #94a3b8;
  background: rgba(30, 41, 59, 0.9);
  padding: 2px 8px;
  border-radius: 999px;
}

.stats-row {
  margin-top: 4px;
  display: flex;
  gap: 12px;
  font-size: 13px;
}

.win {
  color: #4ade80;
}

.loss {
  color: #fb7185;
}

.draw {
  color: #fbbf24;
}

.rate {
  color: #94a3b8;
}

.top-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.clock-pill {
  font-size: 13px;
  color: #cbd5e1;
  background: rgba(15, 23, 42, 0.85);
  border: 1px solid rgba(148, 163, 184, 0.2);
  padding: 8px 12px;
  border-radius: 10px;
}

.btn-outline {
  border: 1px solid rgba(148, 163, 184, 0.35);
  background: transparent;
  color: #e2e8f0;
  padding: 8px 14px;
  border-radius: 10px;
  cursor: pointer;
}

.btn-outline:hover {
  border-color: #fb7185;
  color: #fb7185;
}

.main-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 20px;
}

@media (max-width: 900px) {
  .main-grid {
    grid-template-columns: 1fr;
  }
}

.left-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.hero-card,
.records-card,
.chat-card {
  background: rgba(17, 24, 39, 0.88);
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 18px;
  padding: 22px;
}

.hero-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

.hero-header h2 {
  margin: 0;
  font-size: 22px;
}

.hero-header p {
  margin: 6px 0 0;
  font-size: 13px;
  color: #94a3b8;
}

.mini-board {
  display: grid;
  grid-template-columns: repeat(3, 24px);
  grid-template-rows: repeat(3, 24px);
  gap: 4px;
}

.mini-board span {
  background: #0f172a;
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 6px;
  display: grid;
  place-items: center;
  font-size: 12px;
  font-weight: 800;
}

.x {
  color: #38bdf8;
}

.o {
  color: #fb7185;
}

.match-area {
  margin-top: 22px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.match-btn {
  border: none;
  border-radius: 12px;
  padding: 14px 32px;
  font-size: 16px;
  font-weight: 700;
  color: #0f172a;
  background: linear-gradient(135deg, #38bdf8, #818cf8);
  cursor: pointer;
}

.match-tip {
  font-size: 12px;
  color: #94a3b8;
}

.matching-status {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #38bdf8;
  font-weight: 600;
}

.pulse-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #38bdf8;
  animation: pulse 1.2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.4; transform: scale(1.3); }
}

.cancel-btn {
  border: 1px solid #fb7185;
  background: rgba(251, 113, 133, 0.14);
  color: #fda4af;
  padding: 9px 20px;
  border-radius: 10px;
  cursor: pointer;
}

.card-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}

.card-head h3 {
  margin: 0;
  font-size: 16px;
}

.sub {
  font-size: 12px;
  color: #94a3b8;
}

.btn-sm {
  border: 1px solid rgba(148, 163, 184, 0.3);
  background: transparent;
  color: #cbd5e1;
  border-radius: 8px;
  padding: 5px 10px;
  font-size: 12px;
  cursor: pointer;
}

.empty {
  color: #64748b;
  font-size: 13px;
  text-align: center;
  padding: 28px 0;
}

.record-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 300px;
  overflow-y: auto;
}

.record-item {
  background: rgba(15, 23, 42, 0.75);
  border: 1px solid rgba(148, 163, 184, 0.14);
  border-radius: 12px;
  padding: 12px 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.rec-main {
  display: flex;
  align-items: center;
  gap: 10px;
}

.result-pill {
  font-size: 12px;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 999px;
}

.result-pill.win {
  background: rgba(74, 222, 128, 0.15);
  color: #4ade80;
}

.result-pill.loss {
  background: rgba(251, 113, 133, 0.15);
  color: #fb7185;
}

.result-pill.draw {
  background: rgba(251, 191, 36, 0.15);
  color: #fbbf24;
}

.vs {
  color: #64748b;
  margin: 0 6px;
}

.rec-meta {
  display: flex;
  gap: 10px;
  font-size: 12px;
  color: #94a3b8;
}

.chat-card {
  display: flex;
  flex-direction: column;
  height: 540px;
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-right: 4px;
}

.chat-line {
  background: rgba(15, 23, 42, 0.8);
  border: 1px solid rgba(148, 163, 184, 0.14);
  border-radius: 12px;
  padding: 10px 12px;
}

.chat-line.mine {
  border-color: rgba(56, 189, 248, 0.4);
  background: rgba(14, 116, 144, 0.2);
}

.chat-meta {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #94a3b8;
  margin-bottom: 4px;
}

.chat-text {
  font-size: 14px;
  color: #f1f5f9;
  word-break: break-word;
}

.chat-input-row {
  margin-top: 12px;
  display: flex;
  gap: 8px;
}

.chat-input-row input {
  flex: 1;
  background: #0f172a;
  border: 1px solid rgba(148, 163, 184, 0.25);
  border-radius: 10px;
  padding: 10px 12px;
  color: #f8fafc;
  outline: none;
}

.chat-input-row button {
  border: none;
  border-radius: 10px;
  padding: 0 18px;
  background: #38bdf8;
  color: #0f172a;
  font-weight: 700;
  cursor: pointer;
}

.chat-input-row button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
