package game.common.modules.chat.config

import game.common.modules.config.model.IConfigModule
import game.common.xls.Tables

/*
 功能：聊天频道配置模块，管理内存历史条数与单条内容最大长度。
 */
object ChatConfigModule : IConfigModule {
    @Volatile
    var chatHistoryLimit: Int = 50
        private set

    @Volatile
    var chatMaxContentLen: Int = 200
        private set

    /*
     功能：从 Luban Tables 整理校验聊天配置。
     */
    override fun loadConfig(tables: Tables) {
        val globalConfig = tables.tbGlobalConfig.data()
        val historyLimitTmp = globalConfig.chatHistoryLimit
        val maxContentLenTmp = globalConfig.chatMaxContentLen
        require(historyLimitTmp in 1..500) { "聊天历史条数超出合法范围(1..500): $historyLimitTmp" }
        require(maxContentLenTmp in 1..1000) { "聊天内容最大长度超出合法范围(1..1000): $maxContentLenTmp" }
        chatHistoryLimit = historyLimitTmp
        chatMaxContentLen = maxContentLenTmp
    }
}
