package game.game.modules.player.actor

import game.common.actor.ActorStateBase
import game.game.modules.player.model.Player

/*
 功能：玩家维度 Akka Actor 独占状态，持有当前在线 Player 聚合根。
 */
class PlayerActorState(
    val player: Player,
) : ActorStateBase<PlayerActorId>
