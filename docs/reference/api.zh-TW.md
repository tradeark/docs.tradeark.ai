# API 介面參考

先透過 [GET /health](api/health.md) 檢查本地服務，再讀取[行情](api/market-ticker.md)。下方可按方法或路徑查詢介面。

## 介面地圖

<div class="api-directory" markdown="1">

### 服務與健康

- [GET /health](api/health.md)

### 私有讀介面

- [GET /positions](api/positions.md)
- [GET /balances](api/balances.md)
- [GET /orders-history](api/orders-history.md)
- [GET /positions-history](api/positions-history.md)
- [GET /open-orders](api/open-orders.md)
- [GET /open-tpsl-orders](api/open-tpsl-orders.md)

### 交易寫介面

- [POST /place-order](api/place-order.md)
- [POST /cancel-order](api/cancel-order.md)
- [POST /cancel-open-orders](api/cancel-open-orders.md)
- [POST /close-all](api/close-all.md)
- [POST /set-leverage](api/set-leverage.md)
- [POST /set-margin-mode](api/set-margin-mode.md)
- [POST /set-tpsl](api/set-tpsl.md)
- [POST /cancel-tpsl](api/cancel-tpsl.md)

### 賬戶與本地設定

- [GET/POST /accounts](api/accounts.md)
- [PUT/DELETE /accounts/:id](api/account-by-id.md)
- [POST /accounts/test](api/account-test.md)
- [GET /accounts/:id/test](api/account-by-id-test.md)
- [GET/POST /settings/ai](api/settings-ai.md)
- [GET/POST /settings/bots](api/settings-bots.md)

### 市場資料與 AI

- [GET /market/symbols](api/market-symbols.md)
- [GET /market/ticker](api/market-ticker.md)
- [GET /market/tickers](api/market-tickers.md)
- [GET /market/klines](api/market-klines.md)
- [WS /ws/klines](api/ws-klines.md)
- [POST /ai/proxy](api/ai-proxy.md)

</div>

## 工作室與 API

| 介面操作 | 介面 |
| --- | --- |
| 在行情欄查詢交易對 | [GET /market/symbols](api/market-symbols.md) |
| 切換圖表週期 | [歷史 K 線](api/market-klines.md) · [實時更新](api/ws-klines.md) |
| 檢視賬戶和資產 | [賬戶列表](api/accounts.md) · [餘額](api/balances.md) |
| 核對合約持倉和掛單 | [持倉](api/positions.md) · [普通掛單](api/open-orders.md) · [止盈止損](api/open-tpsl-orders.md) |

!!! note "接入 AI 客戶端"
    在 [AI 防火牆](../guides/ai-firewall.md) 的 **AI 呼叫防護** 中核對賬戶範圍和允許的操作。右側下單面板的勾選只用於介面操作，API 請求需要單獨指定目標賬戶。

## 基本地址

預設本地執行器監聽地址：

```text
http://127.0.0.1:38182
```

WebSocket 行情流使用同一主機：

```text
ws://127.0.0.1:38182/ws/klines
```

## 認證模型

私有讀介面和交易寫介面支援兩種憑據風格：

1. 推薦：傳 `account_id`，複用本地 UI 中已經儲存的賬戶。
2. 直接傳遞憑據時，請使用支援 JSON 請求體的介面。避免把金鑰放在 URL 中，瀏覽器歷史或代理日誌可能記錄這些資訊。

當前契約有一個容易忽略的點：

- 即使傳了 `account_id`，請求裡仍然需要帶 `exchange`，因為路由解析階段需要它。
- 完成賬戶查詢後，已儲存賬戶裡的 `exchange` 和 `testnet` 會覆蓋請求中的對應值。
- `passphrase` 只在 OKX 和 Bitget 上需要。

## 常用請求欄位

| 欄位 | 含義 |
| --- | --- |
| `exchange` | `okx`、`binance`、`bitget`、`gate`、`bybit` |
| `asset_type` | `spot` 或 `swap` |
| `symbol` | `BTCUSDT`、`BTC/USDT` 這類交易對寫法 |
| `account_id` | 由 `/accounts` 返回的 UUID |
| `api_key` / `secret_key` | 直接傳交易所金鑰 |
| `passphrase` | OKX 和 Bitget 的口令 |
| `testnet` | `true` 走測試網或模擬盤，省略或 `false` 走實盤 |
| `quantity_unit` | `base` 或 `exchange`，用於區分數量語義 |

## 響應約定

不同介面族的響應包裹略有區別：

- 大多數私有讀介面和交易寫介面返回 `ApiResponse<T>`。
- `/health` 返回原始 JSON，不帶 `success` 或 `data` 包裹。
- `/accounts`、`/settings/*`、`/market/*` 返回各自獨立的 JSON 結構。
- `/ai/proxy` 會直接透傳上游狀態碼和響應體。

常見成功包裹：

```json
{
  "success": true,
  "data": { "...": "..." }
}
```

常見失敗包裹：

```json
{
  "success": false,
  "error": "可读错误信息"
}
```

## 推薦接入順序

!!! tip "推薦的本地接入方式"
    1. 先用 [GET /health](api/health.md) 確認本地服務已啟動。
    2. 優先透過 [/accounts](api/accounts.md) 儲存賬戶，再在後續請求裡使用 `account_id`。
    3. 先用 [GET /balances](api/balances.md)、[GET /positions](api/positions.md)、[GET /orders-history](api/orders-history.md) 做只讀確認。
    4. 確認無誤後，再使用 [POST /place-order](api/place-order.md)、[POST /set-tpsl](api/set-tpsl.md) 這類寫介面。
