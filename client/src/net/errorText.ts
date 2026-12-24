import { proto } from '../proto/game_proto'

const ERROR_TEXT_MAP: Record<number, string> = {
  [proto.ErrorCode.ErrOk]: '成功',
  [proto.ErrorCode.ErrSystem]: '系统内部错误',
  [proto.ErrorCode.ErrInvalidParam]: '请求参数非法',
  [proto.ErrorCode.ErrNotLoggedIn]: '尚未完成登录',
  [proto.ErrorCode.ErrServiceUnavailable]: '下游服务暂不可用，请稍后重试',
  [proto.ErrorCode.LoginNameInvalid]: '登录名不能为空或超过 32 个字符',
  [proto.ErrorCode.LoginAlreadyLogin]: '账号已在其他设备登录，旧连接已踢出，请再次点击登录',
  [proto.ErrorCode.LoginSectorNotFound]: '目标区服不存在',
  [proto.ErrorCode.TicTacToeAlreadyMatching]: '当前已在匹配队列中',
  [proto.ErrorCode.TicTacToeAlreadyInRoom]: '当前已在井字棋对局中',
  [proto.ErrorCode.TicTacToeNotMatching]: '当前未处于匹配状态',
  [proto.ErrorCode.TicTacToeNotInRoom]: '当前不在任何对局房间中',
  [proto.ErrorCode.TicTacToeRoomFinished]: '对局已结束',
  [proto.ErrorCode.TicTacToeNotYourTurn]: '尚未轮到你的回合',
  [proto.ErrorCode.TicTacToeCellOccupied]: '该格已有棋子',
  [proto.ErrorCode.TicTacToeInvalidCell]: '落子位置超出棋盘范围',
  [proto.ErrorCode.TicTacToeDrawAlreadyPending]: '当前已有待处理的求和请求',
  [proto.ErrorCode.TicTacToeDrawNotPending]: '当前没有待回应的求和请求',
  [proto.ErrorCode.TicTacToeDrawSelfRespond]: '不能回应自己发起的求和请求',
  [proto.ErrorCode.ChatContentEmpty]: '聊天内容不能为空',
  [proto.ErrorCode.ChatContentTooLong]: '聊天内容超出长度上限',
  [proto.ErrorCode.ChatChannelInvalid]: '不支持的聊天频道',
  [proto.ErrorCode.ChatNotInRoom]: '未在对局中，无法发送房间聊天',
}

export function formatErrorCode(code?: number | null): string {
  if (code === undefined || code === null) {
    return '未知错误'
  }
  return ERROR_TEXT_MAP[code] ?? `错误码(${code})`
}
