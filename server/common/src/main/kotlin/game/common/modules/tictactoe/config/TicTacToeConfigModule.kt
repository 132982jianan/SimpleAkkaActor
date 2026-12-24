package game.common.modules.tictactoe.config

import game.common.modules.config.model.IConfigModule
import game.common.xls.Tables

/*
 功能：井字棋全局玩法配置模块，管理棋盘边长与历史战绩查询上限。
 */
object TicTacToeConfigModule : IConfigModule {
    @Volatile
    var boardSize: Int = 3
        private set

    @Volatile
    var recordListLimit: Int = 20
        private set

    /*
     功能：从 Luban Tables 整理校验井字棋配置。
     */
    override fun loadConfig(tables: Tables) {
        val globalConfig = tables.tbGlobalConfig.data()
        val boardSizeTmp = globalConfig.boardSize
        val recordListLimitTmp = globalConfig.recordListLimit
        require(boardSizeTmp == 3) { "井字棋棋盘边长必须为 3，实际为 $boardSizeTmp" }
        require(recordListLimitTmp in 1..100) { "历史战绩单次查询条数超出合法范围(1..100): $recordListLimitTmp" }
        boardSize = boardSizeTmp
        recordListLimit = recordListLimitTmp
    }
}
