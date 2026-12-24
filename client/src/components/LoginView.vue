<template>
  <div class="login-wrap">
    <div class="login-card">
      <div class="brand">
        <div class="logo-grid">
          <span class="x">X</span>
          <span class="o">O</span>
          <span class="o">O</span>
          <span class="x">X</span>
        </div>
        <div>
          <h1>SimpleAkkaActor</h1>
          <p>Akka 本地纯 Protobuf Actor · gRPC 微服务 · 井字棋 1v1</p>
        </div>
      </div>

      <form class="form" @submit.prevent="onSubmit">
        <label class="field">
          <span>Portal 入口地址（留空默认走 Vite 代理 /game）</span>
          <input
            v-model="portalUrl"
            type="text"
            placeholder="例如 http://127.0.0.1:20000（默认留空）"
            :disabled="store.connecting"
          />
        </label>

        <label class="field">
          <span>调试登录名（LoginDebug 无密码自动建角）</span>
          <input
            v-model="loginName"
            type="text"
            maxlength="32"
            placeholder="请输入登录名，如 alice 或 bob"
            :disabled="store.connecting"
            autofocus
          />
        </label>

        <div class="quick-row">
          <span class="quick-label">快速体验：</span>
          <button type="button" class="chip" @click="loginName = 'alice'">alice</button>
          <button type="button" class="chip" @click="loginName = 'bob'">bob</button>
          <button type="button" class="chip" @click="loginName = 'player_' + randomSuffix()">随机账号</button>
        </div>

        <button class="submit-btn" type="submit" :disabled="store.connecting || !loginName.trim()">
          {{ store.connecting ? '正在握手并进入大厅...' : '进入井字棋大厅' }}
        </button>
      </form>

      <div class="hint">
        登录流程：Portal 轮询分配 Game → RSA/AES 加密 WebSocket 握手 → 账号占位/跨服互踢 → 自动进入 1 服
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useGameStore } from '../stores/game'

const store = useGameStore()
const portalUrl = ref(store.portalBaseUrl)
const loginName = ref('alice')

function randomSuffix(): string {
  return Math.floor(100 + Math.random() * 900).toString()
}

function onSubmit() {
  store.login(loginName.value, portalUrl.value)
}
</script>

<style scoped>
.login-wrap {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.login-card {
  width: 100%;
  max-width: 460px;
  background: rgba(17, 24, 39, 0.9);
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
}

.brand {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 28px;
}

.logo-grid {
  width: 56px;
  height: 56px;
  border-radius: 14px;
  background: linear-gradient(135deg, #1e293b, #0f172a);
  border: 1px solid rgba(99, 102, 241, 0.4);
  display: grid;
  grid-template-columns: 1fr 1fr;
  place-items: center;
  font-weight: 800;
  font-size: 18px;
  flex-shrink: 0;
}

.logo-grid .x {
  color: #38bdf8;
}

.logo-grid .o {
  color: #fb7185;
}

.brand h1 {
  margin: 0;
  font-size: 24px;
  letter-spacing: 0.4px;
}

.brand p {
  margin: 4px 0 0;
  font-size: 13px;
  color: #94a3b8;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13px;
  color: #cbd5e1;
}

.field input {
  background: #0f172a;
  border: 1px solid rgba(148, 163, 184, 0.25);
  border-radius: 10px;
  padding: 12px 14px;
  color: #f8fafc;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
}

.field input:focus {
  border-color: #38bdf8;
}

.quick-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.quick-label {
  font-size: 12px;
  color: #94a3b8;
}

.chip {
  border: 1px solid rgba(148, 163, 184, 0.28);
  background: rgba(30, 41, 59, 0.8);
  color: #e2e8f0;
  border-radius: 999px;
  padding: 4px 12px;
  font-size: 12px;
  cursor: pointer;
}

.chip:hover {
  border-color: #38bdf8;
  color: #38bdf8;
}

.submit-btn {
  margin-top: 4px;
  border: none;
  border-radius: 12px;
  padding: 13px;
  font-size: 15px;
  font-weight: 700;
  color: #0f172a;
  background: linear-gradient(135deg, #38bdf8, #818cf8);
  cursor: pointer;
  transition: transform 0.15s, opacity 0.15s;
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-1px);
}

.submit-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.hint {
  margin-top: 20px;
  font-size: 12px;
  line-height: 1.6;
  color: #64748b;
  border-top: 1px solid rgba(148, 163, 184, 0.14);
  padding-top: 14px;
}
</style>
