package game.common.modules.account.config

import game.common.modules.config.model.IConfigModule
import game.common.xls.Tables

/*
 功能：账号与默认区服配置模块，从 Luban GlobalConfig 加载并支持热重载。
 */
object AccountConfigModule : IConfigModule {
    @Volatile
    var defaultSectorId: Int = 1
        private set

    @Volatile
    var defaultSectorName: String = "1服"
        private set

    @Volatile
    var playerSaveIntervalSec: Int = 300
        private set

    /*
     功能：从 Luban Tables 整理校验账号、默认区服与玩家存盘间隔配置。
     */
    override fun loadConfig(tables: Tables) {
        val globalConfig = tables.tbGlobalConfig.data()
        val sectorIdTmp = globalConfig.defaultSectorId
        val sectorNameTmp = globalConfig.defaultSectorName.trim()
        val saveIntervalTmp = globalConfig.playerSaveIntervalSec
        require(sectorIdTmp > 0) { "默认区服 ID 必须大于 0" }
        require(sectorNameTmp.isNotEmpty()) { "默认区服名称不能为空" }
        require(saveIntervalTmp > 0) { "玩家周期存盘间隔必须大于 0 秒" }
        defaultSectorId = sectorIdTmp
        defaultSectorName = sectorNameTmp
        playerSaveIntervalSec = saveIntervalTmp
    }
}
