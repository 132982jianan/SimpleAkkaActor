# SimpleAkkaActor 井字棋分布式游戏项目架构与开发规范（AGENTS.md）

本文档记录项目已达成共识的完整架构、Akka 纯 Protobuf Actor 约束、协议规范、业务规则、配置表、部署方案与代码规范。**编码与重构必须严格遵循本规范。**

---

## 1. 项目总览与技术选型

| 维度 | 选型与版本 |
|---|---|
| 客户端 | `client/`（Vue 3 + Vite + TypeScript + Pinia + `protobufjs` 静态导出 + `node-forge`，独立本地运行） |
| 运维前端 | `server/insight_web/`（Vue 3 + Vite + TypeScript，集群巡检、分布式时间调整与配置热重载） |
| 服务端构建 | **Gradle `9.2.0`** + **Kotlin `2.3.0`** + JDK 21 多模块聚合（`bson-kotlinx` / `common` / `portal` / `game` / `center` / `room` / `insight` / `server`） |
| 并发与 Actor 模型 | **Akka Classic `2.6.21`（`provider = local`，移除 `akka-remote`）**，上层封装 `ActorManagerService` / `ActorGroup` / `ActorRegistryBuilder` / `IActorHandler`；**Akka Actor 邮箱之间只传输原生 Protobuf `MessageLite`（`Ask` / `Answer`，含定时器 `ActorTimerTickAsk`），严禁传递 Kotlin `data class` 包装类**；业务层零 Redis 分布式锁 |
| 进程间通信 | 显式 Protobuf gRPC（`grpc 1.68.1` + `grpc-kotlin 1.4.1`）+ `Cluster.call / post` 门面 + `DaemonRpcImpl` |
| 客户端网络 | Netty WebSocket（`/ws`）+ varint32 分帧 + `CryptServerCodec`（RSA 交换 128 位 AES 密钥）+ `ClientMsg` Protobuf |
| 入口服 Portal | Ktor HTTP，`GET /game` 与 `GET /health` 返回 JSON |
| 策划配置表 | `excel/` 自包含 Luban 4.11（`.NET 8`），竖表 `GlobalConfig.xlsx`，`excel/导出配置.bat` 一键导出前后端 JSON 与代码 |
| 服务发现与配置 | Nacos 3.1.0（`pure`）节点注册发现与端口自增；基础 YAML 内置 + 环境变量覆盖 |
| 数据库与缓存 | MongoDB `5.0.14`（`mongodb-driver-kotlin-coroutine 5.5.1` + `:bson-kotlinx`）+ Redis `7.0.15`（Lettuce 协程，仅用于 `GameClock` 偏移持久化，固定键由 `RedisKeyEnum` 管理，禁止 Lua 脚本） |
| 部署方式 | Docker Compose 10 容器一键部署（`nacos` / `mongodb` / `redis` / `portal` / `game1-2` / `center` / `room1-2` / `insight`），使用华为云 SWR 公共加速镜像，经 `deploy/start.bat` / `deploy/stop.bat` 有序启停 |

---

## 2. 五类节点职责与端口自增

同类型节点按 `--id=<N>`（默认 `1`）自动计算端口：
- 内部 gRPC 端口：`baseRpcPort + id - 1`
- 容器对外监听端口：`basePublicPort + id - 1`；Nacos 暴露对外端口：`basePublicPort + portOffset + id - 1`

| `NodeKind` | 实例数 | 对外基准端口 | gRPC 基准端口 | 核心职责 | 承载 Akka Actor |
|---|---|---|---|---|---|
| `portal` | 1 | HTTP `20000` | `21000` | 检查 `game`/`center`/`room` 就绪后，按编号轮询返回健康 Game 地址 | 无业务 Actor |
| `game` | 2（可扩） | WS `20100+` | `21200+` | Netty WS + RSA/AES 接入、MongoDB 账号占位与跨服互踢、固定 1 服选服、玩家主档与 5 分钟差异存盘、井字棋/聊天请求入口 | `SessionActor`、`AccountActor`、`PlayerActor` |
| `center` | 1 | — | `21300` | 在线会话路由、井字棋 FIFO 匹配队列、纯内存房间路由表、世界聊天广播（内存近 50 条） | `TicTacToeMatchActor`、`TicTacToeRoomMgrActor`、`ChatActor` |
| `room` | 2（可扩） | — | `21400+` | 井字棋 3×3 纯内存权威对局（匹配即开局、落子/认输/求和、房间近 50 条聊天、断线自动快照续盘、终局归档 `DbTicTacToeRecord`） | `TicTacToeRoomActor` |
| `insight` | 1 | HTTP `20900` | `21500` | 分布式逻辑时钟推进/重置、全集群节点巡检、Luban 配置全服热重载 | 无业务 Actor |

---

## 3. Protobuf 与通信规范

- 命名后缀硬性约定：客户端请求 `Req`（奇数 `MsgId`）、响应 `Resp`（偶数 `MsgId`）、推送 `Push`（偶数 `MsgId`）；内部 gRPC 与 Akka Actor 通信统一 `Ask` / `Answer` 一一配对，严禁共用通用 `ActorAnswer`，无通用 `MsgErrorPush`。
- 所有 `.proto` 字段与枚举项带列对齐中文注释；公共结构放在 `//////////下面是一些结构//////////` 下方。
- `server/common` 直接编译 `../../protobuf/client` 与 `../../protobuf/rpc` 并生成 Descriptor Set 做协议校验；客户端通过 `protobuf/导出协议.bat` 静态导出至 `client/src/proto/`。

---

## 4. 编码与分层硬性规范

1. **包名与模块根入口**：统一使用 `game.*`（`game.common`、`game.portal`、`game.game`、`game.center`、`game.room`、`game.insight`、`game.ApplicationKt`），每个模块根包下仅保留唯一 `XxxStart.kt`。
2. **领域分层与依赖注入**：业务放在 `modules/<领域>/`，根包仅保留唯一 `XxxService.kt`，子功能放 `manager/XxxManager.kt`，Actor 三件套放 `actor/`（`XxxActor.kt` / `XxxActorId.kt` / `XxxActorState.kt`），数据模型放 `model/`，客户端请求放 `handler/MsgXxxHandler.kt`（继承 `AbsPlayerRequestHandler`），HTTP 入口放 `controller/XxxController.kt`，Actor 消息注册统一放各节点 `modules/actorHandler/XxxActorHandler.kt`。统一由 `IService` + `SingletonFactory` + `ServiceLifecycle` 扫描与逆序关停，跨领域只能调目标 `XxxService`。
3. **单文件单类与命名约定**：每个业务 `.kt` 文件仅允许 1 个顶层类型；自定义接口以 `I` 开头，抽象类以 `Abs` 开头；内存 Map 统一 `<keyDesc>2<ValueDesc>Map`；Actor 邮箱处理方法以 `handle<领域/Actor><动作>` 命名；严禁单行 `if/else/for/while/when`。
4. **块注释规范**：所有 `XxxService`、`XxxManager`、`XxxRpcImpl` 类声明与对外方法前必须添加 `/* 功能：... */` 多行块注释。
5. **编码与协程规范**：UTF-8 无 BOM + LF（`.bat` 可 CRLF）；脚本零绝对路径；Actor 与 gRPC 链路禁止 `runBlocking` / 阻塞等待；Git 提交信息使用简洁中文。
