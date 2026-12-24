<template>
  <div class="app-root">
    <div v-if="store.toastText" class="global-toast" :class="{ err: store.toastError }">
      {{ store.toastText }}
    </div>

    <LoginView v-if="store.screen === 'login'" />
    <LobbyView v-else-if="store.screen === 'lobby'" />
    <TicTacToeRoomView v-else />
  </div>
</template>

<script setup lang="ts">
import LoginView from './components/LoginView.vue'
import LobbyView from './components/LobbyView.vue'
import TicTacToeRoomView from './components/TicTacToeRoomView.vue'
import { useGameStore } from './stores/game'

const store = useGameStore()
</script>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'PingFang SC', 'Microsoft YaHei', sans-serif;
  background: radial-gradient(circle at top, #1e293b 0%, #0b1120 65%);
  color: #f8fafc;
  min-height: 100vh;
}

.app-root {
  min-height: 100vh;
}

.global-toast {
  position: fixed;
  top: 18px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 100;
  background: rgba(15, 23, 42, 0.95);
  border: 1px solid rgba(56, 189, 248, 0.55);
  color: #e0f2fe;
  padding: 10px 20px;
  border-radius: 999px;
  font-size: 14px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4);
}

.global-toast.err {
  border-color: rgba(251, 113, 133, 0.65);
  color: #fecdd3;
}
</style>
