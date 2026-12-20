# /accounts/test

用於測試一組原始交易所憑據，但不會儲存到賬戶列表裡。

## POST /accounts/test

### 請求體欄位

| 欄位 | 必填 | 說明 |
| --- | --- | --- |
| `exchange` | 是 | 交易所標識 |
| `api_key` | 是 | 交易所 API Key |
| `secret_key` | 是 | 交易所 Secret |
| `passphrase` | 條件必填 | OKX 和 Bitget 需要 |
| `testnet` | 可選 | 測試網或模擬盤開關 |

### 響應示例

```json
{ "ok": true }
```

或

```json
{ "ok": false, "message": "exchange returned an authentication error" }
```

## 說明

- 執行器會透過嘗試讀取餘額來驗證這組憑據。
- 交易所驗證失敗時，介面仍可能返回 HTTP 200，但 `ok=false`。