# TradeArk 使用手冊

從工作室介面開始，連線交易所、檢視行情，或透過本地 API 讀取資料。

<div class="doc-start" markdown="1">

- [**首次啟動**](getting-started/first-run.md) 開啟面板並檢查本地服務。
- [**工作室介面**](guides/ui-tour.md) 找到行情欄、下單區與 AI 助理。
- [**AI 防火牆**](guides/ai-firewall.md) 設定許可權，檢視攔截與處置記錄。
- [**API 介面參考**](reference/api.md) 按路徑查詢 HTTP 和 WebSocket 介面。

</div>

## 從介面找到介面

| 工作室位置 | 對應介面 |
| --- | --- |
| 頂部線上狀態 | [GET /health](reference/api/health.md) |
| 行情欄 | [GET /market/symbols](reference/api/market-symbols.md) |
| K 線圖 | [GET /market/klines](reference/api/market-klines.md) |
| 右上角賬戶 | [GET /accounts](reference/api/accounts.md) |
| 底部持倉 | [GET /positions](reference/api/positions.md) |
| 底部掛單 | [GET /open-orders](reference/api/open-orders.md) |

## 第一次使用

1. [下載安裝](getting-started/installation.md) 後，在執行 TradeArk 的裝置上開啟 `http://127.0.0.1:38182/`。
2. 開啟 **交易面板**，在頂部[行情欄](guides/market-sidebar.md)選擇交易所、市場型別和交易對。
3. 從右上角[新增賬戶](guides/add-account.md)，先用模擬賬戶核對[資產](guides/assets-tab.md)和[持倉](guides/positions-tab.md)。
4. 繼續閱讀[手動交易](guides/manual-trading.md)、[AI 與自動化](guides/ai-automation.md)或[更新與維護](guides/update-maintenance.md)。

!!! note "版本與主題"
    本手冊以工作室為主。舊版客戶端和部分示例截圖使用經典佈局。可在 **設定 → 介面主題** 檢視當前版本提供的選項。
