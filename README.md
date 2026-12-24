# SimpleAkkaActor · 井字棋分布式游戏全栈项目

基于 **Akka Classic（本地模式 · 纯 Protobuf 邮箱通信）+ 显式 gRPC 跨进程通信 + Netty WebSocket（RSA/AES 加密）+ Vue 3** 的分布式井字棋 1v1 全栈开源示例项目。

项目目录结构、五类节点微服务拓扑、全链路 Protobuf/gRPC 通信、Luban 策划表、分布式逻辑时钟运维台、Docker Compose 一键编排与代码风格全面对标 `SimpleKtActor`，并发内核采用 **Akka Classic（`provider = local`）** 承载进程内 Actor，并严格保证 **Akka Actor 邮箱之间仅传输原生 Protobuf `MessageLite`（`Ask`/`Answer`），绝不使用 Kotlin `data class` 包装**。

---

## 核心架构亮点

- **去 Gate 化五类节点集群**：彻底移除 `gate` 与 `akka-remote`（Artery），聚合打包为单一 `server.jar`，按 `--kind` / `--id` 启动 `portal`、`game (×2)`、`center`、`room (×2)`、`insight`，依托 **Nacos 3.1** 实现服务发现与端口自增。
- **Akka Classic 本地 Actor + 纯 Protobuf 邮箱**：底层运行于 Akka Classic `ActorSystem(provider = local)`，上层封装 `ActorManagerService` / `ActorGroup` / `actor/` 三件套 / `modules/actorHandler/`；`postProto` / `callProto` 直接通过 `ActorRef.tell` / `Patterns.ask` 收发原生 Protobuf（含定时器 `ActorTimerTickAsk`），单 Actor 内部单协程严格串行处理 `suspend` 业务，彻底杜绝并发竞态。
- **全链路 Protobuf + 显式 gRPC**：客户端经 Portal `GET /game` 获取健康 `Game` 地址后直连 Netty WebSocket（`/ws` + varint32 分帧 + RSA/AES-128 加密 + `ClientMsg`）；服务端进程间全部通过 `Cluster.call / post` 封装显式 gRPC 连接池与 `DaemonRpcImpl`。
- **完整井字棋 1v1 体验**：三步登录（固定 1 服）与 MongoDB 原子占位跨服互踢、全局 FIFO 匹配（满 2 人即开局随机 X/O）、3×3 权威棋盘（落子/认输/求和/回应）、断线绝不判负自动推全量快照续盘、大厅世界聊天 + 房内近 50 条聊天、胜负平战绩统计与历史对局归档（`DbTicTacToeRecord`）。
- **Vue 3 客户端与运维体系**：根目录 `client/`（Vue 3 + Vite + TS + Pinia + 静态 `protobufjs` + `node-forge`）；自包含 `excel/` Luban 4.11 配置表导出与热重载；分布式逻辑时钟 `GameClock` + `server/insight_web/` 运维前端。

---

## 实机运行效果

<div align="center">
  <img src="imgs/01_login.jpg" alt="Vue 3 登录与 Portal 寻址界面" width="60%" />
  <br/>
  <sub>登录界面：Portal 轮询分配健康 Game 节点、RSA/AES 加密 WebSocket 握手、无密码调试登录并自动选 1 服</sub>
</div>

<br/>

<div align="center">
  <img src="imgs/02_tictactoe_playing.jpg" alt="双人井字棋 1v1 实时对弈与房间聊天" width="96%" />
  <br/>
  <sub>双人井字棋 1v1 实时对局（alice vs bob）：跨 Game 节点实时落子同步、回合高亮、在线状态与房内实时聊天</sub>
</div>

---

## 目录总览

```text
SimpleAkkaActor/
├── biz/                        # 架构重构与业务设计共识文档
├── client/                     # Vue 3 + Vite + TypeScript + Pinia 井字棋客户端
├── deploy/                     # Docker Compose 10 容器一键部署（start.bat / stop.bat）
├── excel/                      # 自包含 Luban 4.11 策划表（GlobalConfig.xlsx）与导出脚本
├── imgs/                       # README 实机展示截图
├── protobuf/                   # 全链路 Protobuf 定义（client/ & rpc/）与前端静态导出脚本
├── server/                     # Kotlin 2.3.0 + Gradle 9.2.0 + JDK 21 多模块服务端
│   ├── bson-kotlinx/           # MongoDB kotlinx.serialization BSON 适配
│   ├── common/                 # Akka 纯 Protobuf Actor 引擎、Cluster(gRPC)、Nacos、Mongo/Redis、GameClock、Luban、Netty
│   ├── portal/                 # Portal 入口服（HTTP 20000 / gRPC 21000）
│   ├── game/                   # Game 逻辑与 WS 网关服（WS 20100+ / gRPC 21200+）
│   ├── center/                 # Center 中心服（gRPC 21300）
│   ├── room/                   # Room 井字棋对局服（gRPC 21400+）
│   ├── insight/                # Insight 运维服（HTTP 20900 / gRPC 21500）
│   ├── server/                 # 聚合启动入口（game.ApplicationKt）
│   └── insight_web/            # Vue 3 集群运维前端
├── AGENTS.md                   # 项目架构与编码硬性规范
└── README.md                   # 项目说明文档
```

---

## 快速启动

### 1. 构建与运行服务端测试

```powershell
cd server
.\gradlew.bat test :server:installDist
```

### 2. 一键拉起 10 容器 Docker 服务端集群

```powershell
# 首次运行如未存在 deploy\.env，先复制模板：
copy deploy\.env.example deploy\.env

# 一键打包服务端并按依赖顺序拉起 nacos / mongodb / redis / center / room1-2 / game1-2 / portal / insight
.\deploy\start.bat

# 逆序优雅停服
.\deploy\stop.bat
```

| 服务 | 默认访问地址 |
| --- | --- |
| Portal 选服 / 健康检查 | `http://127.0.0.1:20000/game` / `http://127.0.0.1:20000/health` |
| Game1 / Game2 WebSocket | `ws://127.0.0.1:20100/ws` / `ws://127.0.0.1:20101/ws` |
| Insight 运维 API | `http://127.0.0.1:20900/api/game-time` |
| Nacos 控制台 | `http://127.0.0.1:38080` |

### 3. 启动 Vue 3 游戏客户端与运维前端

```powershell
# 启动游戏客户端（默认 http://127.0.0.1:5180，已代理 /game 至 Portal）
cd client
npm install
npm run dev

# 启动集群运维前端（可选）
cd server\insight_web
npm install
npm run dev
```

### 4. 修改协议或配置表后重新导出

```powershell
# 重新静态导出客户端 Protobuf（生成 client/src/proto/game_proto.{js,d.ts}）
.\protobuf\导出协议.bat

# 重新导出 Luban 前后端配置与代码
.\excel\导出配置.bat
```
