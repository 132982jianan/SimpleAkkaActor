import { defineStore } from 'pinia'
import { proto } from '../proto/game_proto'
import { GameSocket } from '../net/gameSocket'
import { fetchGameWsUrl } from '../net/portalApi'
import { formatErrorCode } from '../net/errorText'

export type AppScreen = 'login' | 'lobby' | 'room'

export interface IPlayerView {
  playerId: string
  nickname: string
  sectorId: number
  wins: number
  losses: number
  draws: number
}

export interface IRoomPlayerView {
  playerId: string
  nickname: string
  piece: number
  online: boolean
}

export interface IChatMessageView {
  msgUid: string
  channel: number
  senderId: string
  senderName: string
  content: string
  timestamp: number
}

export interface IRecordView {
  recordId: string
  xPlayerId: string
  xNickname: string
  oPlayerId: string
  oNickname: string
  winnerPlayerId: string
  winnerPiece: number
  reason: number
  totalMoves: number
  startedAtMillis: number
  endedAtMillis: number
}

export interface IGameOverView {
  roomId: string
  winnerPiece: number
  winnerPlayerId: string
  reason: number
  winningLine: number[]
  totalMoves: number
  endedAtMillis: number
}

function toIdString(value: number | { toString(): string } | null | undefined): string {
  if (value === null || value === undefined) {
    return '0'
  }
  return String(value)
}

function toNumber(value: number | { toNumber?: () => number; toString(): string } | null | undefined): number {
  if (value === null || value === undefined) {
    return 0
  }
  if (typeof value === 'number') {
    return value
  }
  if (typeof value.toNumber === 'function') {
    return value.toNumber()
  }
  return Number(String(value))
}

function mapChatMessage(msg: proto.IChatMessage): IChatMessageView {
  return {
    msgUid: toIdString(msg.msgUid),
    channel: msg.channel ?? 0,
    senderId: toIdString(msg.senderId),
    senderName: msg.senderName || '玩家',
    content: msg.content || '',
    timestamp: toNumber(msg.timestamp),
  }
}

const socket = new GameSocket()
let clockInterval: number | null = null
let matchInterval: number | null = null

export const useGameStore = defineStore('game', {
  state: () => ({
    screen: 'login' as AppScreen,
    portalBaseUrl: '',
    wsUrl: '',
    connecting: false,
    accountId: '',
    player: null as IPlayerView | null,
    serverTimeBaseMillis: 0,
    serverTimeSamplePerf: 0,
    liveServerTimeMillis: 0,

    // Toast
    toastText: '',
    toastError: false,

    // Matching
    matching: false,
    matchElapsedSec: 0,

    // Room
    roomId: '0',
    xPlayer: null as IRoomPlayerView | null,
    oPlayer: null as IRoomPlayerView | null,
    board: [0, 0, 0, 0, 0, 0, 0, 0, 0] as number[],
    currentTurn: 0,
    moveCount: 0,
    lastMoveIndex: -1,
    drawOfferPlayerId: '0',
    drawOfferFromName: '',
    roomMessages: [] as IChatMessageView[],
    gameOver: null as IGameOverView | null,

    // World chat & Records
    worldMessages: [] as IChatMessageView[],
    records: [] as IRecordView[],
    recordsLoading: false,
    socketBound: false,
  }),

  getters: {
    myPiece(state): number {
      if (!state.player) {
        return 0
      }
      if (state.xPlayer && state.xPlayer.playerId === state.player.playerId) {
        return proto.TicTacToePiece.PieceX
      }
      if (state.oPlayer && state.oPlayer.playerId === state.player.playerId) {
        return proto.TicTacToePiece.PieceO
      }
      return 0
    },

    isMyTurn(state): boolean {
      if (state.gameOver || !state.player) {
        return false
      }
      const mine =
        state.xPlayer?.playerId === state.player.playerId
          ? proto.TicTacToePiece.PieceX
          : state.oPlayer?.playerId === state.player.playerId
            ? proto.TicTacToePiece.PieceO
            : 0
      return mine !== 0 && state.currentTurn === mine
    },

    incomingDrawOffer(state): boolean {
      if (!state.player || state.gameOver) {
        return false
      }
      return state.drawOfferPlayerId !== '0' && state.drawOfferPlayerId !== state.player.playerId
    },
  },

  actions: {
    showToast(text: string, isError = false) {
      this.toastText = text
      this.toastError = isError
      window.setTimeout(() => {
        if (this.toastText === text) {
          this.toastText = ''
        }
      }, 4000)
    },

    updateServerClock(serverTimeMillis: number) {
      if (serverTimeMillis <= 0) {
        return
      }
      this.serverTimeBaseMillis = serverTimeMillis
      this.serverTimeSamplePerf = performance.now()
      this.liveServerTimeMillis = serverTimeMillis
      if (clockInterval === null) {
        clockInterval = window.setInterval(() => {
          if (this.serverTimeBaseMillis > 0) {
            this.liveServerTimeMillis = this.serverTimeBaseMillis + (performance.now() - this.serverTimeSamplePerf)
          }
        }, 1000)
      }
    },

    ensureSocketListeners() {
      if (this.socketBound) {
        return
      }
      this.socketBound = true
      socket.onMessage((msgId, body) => {
        this.handleServerMessage(msgId, body)
      })
      socket.onClose((reason) => {
        this.connecting = false
        this.stopMatchTimer()
        if (this.screen !== 'login') {
          this.resetSessionState()
          this.showToast(`连接已断开：${reason}`, true)
        }
      })
    },

    async login(loginName: string, portalUrl: string) {
      const trimmed = loginName.trim()
      if (!trimmed) {
        this.showToast('请输入登录名', true)
        return
      }
      this.ensureSocketListeners()
      this.portalBaseUrl = portalUrl.trim()
      this.connecting = true
      try {
        const wsUrl = await fetchGameWsUrl(this.portalBaseUrl)
        this.wsUrl = wsUrl
        await socket.connect(wsUrl)
        const reqBody = proto.AccountLoginReq.encode(
          proto.AccountLoginReq.create({
            loginType: proto.LoginType.LoginDebug,
            loginName: trimmed,
            token: '',
          }),
        ).finish()
        socket.send(proto.MsgId.MsgAccountLoginReq, reqBody)
      } catch (err) {
        this.connecting = false
        const msg = err instanceof Error ? err.message : String(err)
        this.showToast(msg, true)
      }
    },

    logout() {
      socket.disconnect()
      this.resetSessionState()
      this.showToast('已退出登录')
    },

    resetSessionState() {
      this.screen = 'login'
      this.connecting = false
      this.accountId = ''
      this.player = null
      this.matching = false
      this.stopMatchTimer()
      this.clearRoomState()
      this.worldMessages = []
      this.records = []
    },

    clearRoomState() {
      this.roomId = '0'
      this.xPlayer = null
      this.oPlayer = null
      this.board = [0, 0, 0, 0, 0, 0, 0, 0, 0]
      this.currentTurn = 0
      this.moveCount = 0
      this.lastMoveIndex = -1
      this.drawOfferPlayerId = '0'
      this.drawOfferFromName = ''
      this.roomMessages = []
      this.gameOver = null
    },

    startMatchTimer() {
      this.stopMatchTimer()
      this.matchElapsedSec = 0
      matchInterval = window.setInterval(() => {
        this.matchElapsedSec += 1
      }, 1000)
    },

    stopMatchTimer() {
      if (matchInterval !== null) {
        clearInterval(matchInterval)
        matchInterval = null
      }
      this.matchElapsedSec = 0
    },

    startMatch() {
      const body = proto.TicTacToeMatchStartReq.encode(proto.TicTacToeMatchStartReq.create({})).finish()
      socket.send(proto.MsgId.MsgTicTacToeMatchStartReq, body)
    },

    cancelMatch() {
      const body = proto.TicTacToeMatchCancelReq.encode(proto.TicTacToeMatchCancelReq.create({})).finish()
      socket.send(proto.MsgId.MsgTicTacToeMatchCancelReq, body)
    },

    makeMove(index: number) {
      if (!this.isMyTurn || this.board[index] !== 0) {
        return
      }
      const body = proto.TicTacToeMoveReq.encode(proto.TicTacToeMoveReq.create({ index })).finish()
      socket.send(proto.MsgId.MsgTicTacToeMoveReq, body)
    },

    resign() {
      const body = proto.TicTacToeResignReq.encode(proto.TicTacToeResignReq.create({})).finish()
      socket.send(proto.MsgId.MsgTicTacToeResignReq, body)
    },

    offerDraw() {
      const body = proto.TicTacToeDrawOfferReq.encode(proto.TicTacToeDrawOfferReq.create({})).finish()
      socket.send(proto.MsgId.MsgTicTacToeDrawOfferReq, body)
    },

    respondDraw(accept: boolean) {
      const body = proto.TicTacToeDrawRespondReq.encode(proto.TicTacToeDrawRespondReq.create({ accept })).finish()
      socket.send(proto.MsgId.MsgTicTacToeDrawRespondReq, body)
    },

    sendChat(channel: number, content: string) {
      const trimmed = content.trim()
      if (!trimmed) {
        return
      }
      const body = proto.ChatSendReq.encode(
        proto.ChatSendReq.create({
          channel,
          content: trimmed,
        }),
      ).finish()
      socket.send(proto.MsgId.MsgChatSendReq, body)
    },

    fetchRecords() {
      this.recordsLoading = true
      const body = proto.TicTacToeRecordListReq.encode(proto.TicTacToeRecordListReq.create({})).finish()
      socket.send(proto.MsgId.MsgTicTacToeRecordListReq, body)
    },

    backToLobby() {
      this.clearRoomState()
      this.screen = 'lobby'
      this.fetchRecords()
    },

    applyPlayerBrief(brief?: proto.IPlayerBrief | null) {
      if (!brief) {
        return
      }
      this.player = {
        playerId: toIdString(brief.playerId),
        nickname: brief.nickname || '玩家',
        sectorId: brief.sectorId ?? 1,
        wins: brief.ticTacToeStats?.wins ?? 0,
        losses: brief.ticTacToeStats?.losses ?? 0,
        draws: brief.ticTacToeStats?.draws ?? 0,
      }
    },

    handleServerMessage(msgId: number, body: Uint8Array) {
      switch (msgId) {
        case proto.MsgId.MsgHeartBeatResp: {
          const resp = proto.HeartBeatResp.decode(body)
          this.updateServerClock(toNumber(resp.serverTime))
          break
        }
        case proto.MsgId.MsgAccountLoginResp: {
          const resp = proto.AccountLoginResp.decode(body)
          if (resp.code !== proto.ErrorCode.ErrOk) {
            this.connecting = false
            this.showToast(formatErrorCode(resp.code), true)
            socket.disconnect()
            return
          }
          this.accountId = resp.accountId || ''
          const sectorReq = proto.SectorListReq.encode(proto.SectorListReq.create({})).finish()
          socket.send(proto.MsgId.MsgSectorListReq, sectorReq)
          break
        }
        case proto.MsgId.MsgSectorListResp: {
          const resp = proto.SectorListResp.decode(body)
          const firstSectorId = resp.sectors?.[0]?.sectorId ?? 1
          const loginReq = proto.PlayerLoginReq.encode(
            proto.PlayerLoginReq.create({ sectorId: firstSectorId }),
          ).finish()
          socket.send(proto.MsgId.MsgPlayerLoginReq, loginReq)
          break
        }
        case proto.MsgId.MsgPlayerLoginResp: {
          const resp = proto.PlayerLoginResp.decode(body)
          this.connecting = false
          if (resp.code !== proto.ErrorCode.ErrOk) {
            this.showToast(formatErrorCode(resp.code), true)
            socket.disconnect()
            return
          }
          this.applyPlayerBrief(resp.player)
          this.updateServerClock(toNumber(resp.serverTime))
          this.screen = 'lobby'
          this.fetchRecords()
          break
        }
        case proto.MsgId.MsgPlayerLoginFinishPush: {
          const push = proto.PlayerLoginFinishPush.decode(body)
          if (push.inRoom) {
            this.showToast('检测到未结束井字棋对局，正在自动恢复棋盘...')
          }
          break
        }
        case proto.MsgId.MsgAccountFailPush: {
          const push = proto.AccountFailPush.decode(body)
          this.connecting = false
          this.showToast(push.message || formatErrorCode(push.code), true)
          socket.disconnect()
          break
        }
        case proto.MsgId.MsgAccountLogoutPush: {
          const push = proto.AccountLogoutPush.decode(body)
          socket.disconnect()
          this.resetSessionState()
          this.showToast(push.message || '账号已下线', true)
          break
        }
        case proto.MsgId.MsgPlayerInfoPush: {
          const push = proto.PlayerInfoPush.decode(body)
          this.applyPlayerBrief(push.player)
          break
        }
        case proto.MsgId.MsgGameTimeSyncPush: {
          const push = proto.GameTimeSyncPush.decode(body)
          this.updateServerClock(toNumber(push.serverTime))
          this.showToast('服务器分布式逻辑时间已同步')
          break
        }
        case proto.MsgId.MsgPlayerDayChangedPush: {
          const push = proto.PlayerDayChangedPush.decode(body)
          this.updateServerClock(toNumber(push.serverTime))
          this.applyPlayerBrief(push.player)
          this.showToast('已跨入新业务日')
          break
        }
        case proto.MsgId.MsgTicTacToeMatchStartResp: {
          const resp = proto.TicTacToeMatchStartResp.decode(body)
          if (resp.code !== proto.ErrorCode.ErrOk) {
            this.matching = false
            this.stopMatchTimer()
            this.showToast(formatErrorCode(resp.code), true)
          } else {
            this.matching = true
            this.startMatchTimer()
          }
          break
        }
        case proto.MsgId.MsgTicTacToeMatchCancelResp: {
          const resp = proto.TicTacToeMatchCancelResp.decode(body)
          this.matching = false
          this.stopMatchTimer()
          if (resp.code !== proto.ErrorCode.ErrOk) {
            this.showToast(formatErrorCode(resp.code), true)
          } else {
            this.showToast('已取消匹配')
          }
          break
        }
        case proto.MsgId.MsgTicTacToeMatchSuccessPush: {
          const push = proto.TicTacToeMatchSuccessPush.decode(body)
          this.matching = false
          this.stopMatchTimer()
          this.roomId = toIdString(push.roomId)
          this.gameOver = null
          this.showToast(`匹配成功！对手：${push.opponentName}`)
          break
        }
        case proto.MsgId.MsgTicTacToeRoomSnapshotPush: {
          const snap = proto.TicTacToeRoomSnapshotPush.decode(body)
          this.matching = false
          this.stopMatchTimer()
          this.roomId = toIdString(snap.roomId)
          this.xPlayer = snap.xPlayer
            ? {
                playerId: toIdString(snap.xPlayer.playerId),
                nickname: snap.xPlayer.nickname || '先手 X',
                piece: snap.xPlayer.piece ?? proto.TicTacToePiece.PieceX,
                online: snap.xPlayer.online ?? true,
              }
            : null
          this.oPlayer = snap.oPlayer
            ? {
                playerId: toIdString(snap.oPlayer.playerId),
                nickname: snap.oPlayer.nickname || '后手 O',
                piece: snap.oPlayer.piece ?? proto.TicTacToePiece.PieceO,
                online: snap.oPlayer.online ?? true,
              }
            : null
          this.board = (snap.board && snap.board.length === 9 ? [...snap.board] : [0, 0, 0, 0, 0, 0, 0, 0, 0])
          this.currentTurn = snap.currentTurn ?? proto.TicTacToePiece.PieceX
          this.moveCount = snap.moveCount ?? 0
          this.lastMoveIndex = snap.lastMoveIndex ?? -1
          this.drawOfferPlayerId = toIdString(snap.drawOfferPlayerId)
          this.drawOfferFromName =
            this.drawOfferPlayerId === this.xPlayer?.playerId
              ? this.xPlayer.nickname
              : this.drawOfferPlayerId === this.oPlayer?.playerId
                ? this.oPlayer.nickname
                : ''
          this.roomMessages = (snap.roomMessages || []).map(mapChatMessage)
          this.gameOver = null
          this.screen = 'room'
          break
        }
        case proto.MsgId.MsgTicTacToeMoveResp: {
          const resp = proto.TicTacToeMoveResp.decode(body)
          if (resp.code !== proto.ErrorCode.ErrOk) {
            this.showToast(formatErrorCode(resp.code), true)
          }
          break
        }
        case proto.MsgId.MsgTicTacToeMovePush: {
          const push = proto.TicTacToeMovePush.decode(body)
          if (toIdString(push.roomId) !== this.roomId) {
            return
          }
          const idx = push.index ?? -1
          if (idx >= 0 && idx < 9) {
            const nextBoard = [...this.board]
            nextBoard[idx] = push.piece ?? 0
            this.board = nextBoard
            this.lastMoveIndex = idx
          }
          this.moveCount = push.moveCount ?? this.moveCount + 1
          this.currentTurn = push.nextTurn ?? 0
          this.drawOfferPlayerId = '0'
          this.drawOfferFromName = ''
          break
        }
        case proto.MsgId.MsgTicTacToeResignResp: {
          const resp = proto.TicTacToeResignResp.decode(body)
          if (resp.code !== proto.ErrorCode.ErrOk) {
            this.showToast(formatErrorCode(resp.code), true)
          }
          break
        }
        case proto.MsgId.MsgTicTacToeDrawOfferResp: {
          const resp = proto.TicTacToeDrawOfferResp.decode(body)
          if (resp.code !== proto.ErrorCode.ErrOk) {
            this.showToast(formatErrorCode(resp.code), true)
          } else if (this.player) {
            this.drawOfferPlayerId = this.player.playerId
            this.showToast('已向对手发送求和请求')
          }
          break
        }
        case proto.MsgId.MsgTicTacToeDrawOfferPush: {
          const push = proto.TicTacToeDrawOfferPush.decode(body)
          if (toIdString(push.roomId) !== this.roomId) {
            return
          }
          this.drawOfferPlayerId = toIdString(push.fromPlayerId)
          this.drawOfferFromName = push.fromNickname || '对手'
          this.showToast(`${this.drawOfferFromName} 发起求和请求`)
          break
        }
        case proto.MsgId.MsgTicTacToeDrawRespondResp: {
          const resp = proto.TicTacToeDrawRespondResp.decode(body)
          if (resp.code !== proto.ErrorCode.ErrOk) {
            this.showToast(formatErrorCode(resp.code), true)
          }
          break
        }
        case proto.MsgId.MsgTicTacToeDrawResultPush: {
          const push = proto.TicTacToeDrawResultPush.decode(body)
          if (toIdString(push.roomId) !== this.roomId) {
            return
          }
          this.drawOfferPlayerId = '0'
          this.drawOfferFromName = ''
          if (!push.accepted) {
            this.showToast('求和请求已被拒绝')
          }
          break
        }
        case proto.MsgId.MsgTicTacToePlayerStatusPush: {
          const push = proto.TicTacToePlayerStatusPush.decode(body)
          if (toIdString(push.roomId) !== this.roomId) {
            return
          }
          const pid = toIdString(push.playerId)
          if (this.xPlayer && this.xPlayer.playerId === pid) {
            this.xPlayer = { ...this.xPlayer, online: Boolean(push.online) }
          }
          if (this.oPlayer && this.oPlayer.playerId === pid) {
            this.oPlayer = { ...this.oPlayer, online: Boolean(push.online) }
          }
          break
        }
        case proto.MsgId.MsgTicTacToeGameOverPush: {
          const push = proto.TicTacToeGameOverPush.decode(body)
          if (toIdString(push.roomId) !== this.roomId) {
            return
          }
          this.currentTurn = 0
          this.drawOfferPlayerId = '0'
          this.drawOfferFromName = ''
          this.gameOver = {
            roomId: toIdString(push.roomId),
            winnerPiece: push.winnerPiece ?? 0,
            winnerPlayerId: toIdString(push.winnerPlayerId),
            reason: push.reason ?? 0,
            winningLine: push.winningLine ? [...push.winningLine] : [],
            totalMoves: push.totalMoves ?? this.moveCount,
            endedAtMillis: toNumber(push.endedAtMillis),
          }
          break
        }
        case proto.MsgId.MsgTicTacToeRecordListResp: {
          const resp = proto.TicTacToeRecordListResp.decode(body)
          this.recordsLoading = false
          if (resp.code === proto.ErrorCode.ErrOk) {
            this.records = (resp.records || []).map((r) => ({
              recordId: toIdString(r.recordId),
              xPlayerId: toIdString(r.xPlayerId),
              xNickname: r.xNickname || 'X',
              oPlayerId: toIdString(r.oPlayerId),
              oNickname: r.oNickname || 'O',
              winnerPlayerId: toIdString(r.winnerPlayerId),
              winnerPiece: r.winnerPiece ?? 0,
              reason: r.reason ?? 0,
              totalMoves: r.totalMoves ?? 0,
              startedAtMillis: toNumber(r.startedAtMillis),
              endedAtMillis: toNumber(r.endedAtMillis),
            }))
          }
          break
        }
        case proto.MsgId.MsgChatSendResp: {
          const resp = proto.ChatSendResp.decode(body)
          if (resp.code !== proto.ErrorCode.ErrOk) {
            this.showToast(formatErrorCode(resp.code), true)
          }
          break
        }
        case proto.MsgId.MsgWorldChatHistoryPush: {
          const push = proto.WorldChatHistoryPush.decode(body)
          this.worldMessages = (push.history?.messages || []).map(mapChatMessage)
          break
        }
        case proto.MsgId.MsgChatHistoryResp: {
          const resp = proto.ChatHistoryResp.decode(body)
          if (resp.channel === proto.ChatChannel.ChatWorld) {
            this.worldMessages = (resp.messages || []).map(mapChatMessage)
          }
          break
        }
        case proto.MsgId.MsgChatMessagePush: {
          const push = proto.ChatMessagePush.decode(body)
          if (!push.message) {
            return
          }
          const mapped = mapChatMessage(push.message)
          if (mapped.channel === proto.ChatChannel.ChatWorld) {
            this.worldMessages = [...this.worldMessages.slice(-49), mapped]
          } else if (mapped.channel === proto.ChatChannel.ChatRoom) {
            this.roomMessages = [...this.roomMessages.slice(-49), mapped]
          }
          break
        }
        default:
          break
      }
    },
  },
})
