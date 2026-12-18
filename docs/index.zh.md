# TradeArk 使用手册

从工作室界面开始，连接交易所、查看行情，或通过本地 API 读取数据。

<div class="doc-start" markdown="1">

- [**首次启动**](getting-started/first-run.md) 打开面板并检查本地服务。
- [**工作室界面**](guides/ui-tour.md) 找到行情栏、下单区与 AI 助理。
- [**AI 防火墙**](guides/ai-firewall.md) 设置权限，查看拦截与处置记录。
- [**API 接口参考**](reference/api.md) 按路径查找 HTTP 和 WebSocket 接口。

</div>

## 从界面找到接口

| 工作室位置 | 对应接口 |
| --- | --- |
| 顶部在线状态 | [GET /health](reference/api/health.md) |
| 行情栏 | [GET /market/symbols](reference/api/market-symbols.md) |
| K 线图 | [GET /market/klines](reference/api/market-klines.md) |
| 右上角账户 | [GET /accounts](reference/api/accounts.md) |
| 底部持仓 | [GET /positions](reference/api/positions.md) |
| 底部挂单 | [GET /open-orders](reference/api/open-orders.md) |

## 第一次使用

1. [下载安装](getting-started/installation.md) 后，在运行 TradeArk 的设备上打开 `http://127.0.0.1:38182/`。
2. 打开 **交易面板**，在顶部[行情栏](guides/market-sidebar.md)选择交易所、市场类型和交易对。
3. 从右上角[添加账户](guides/add-account.md)，先用模拟账户核对[资产](guides/assets-tab.md)和[持仓](guides/positions-tab.md)。
4. 继续阅读[手动交易](guides/manual-trading.md)、[AI 与自动化](guides/ai-automation.md)或[更新与维护](guides/update-maintenance.md)。

!!! note "版本与主题"
    本手册以工作室为主。旧版客户端和部分示例截图使用经典布局。可在 **设置 → 界面主题** 查看当前版本提供的选项。
