# GET /health

檢查本地服務是否線上。`GET /api/health` 返回同樣的健康檢查結果。

## 請求方式

沒有查詢引數，沒有請求體，也不需要認證。

## 示例

```bash
curl -fsS http://127.0.0.1:38182/health
```

## 響應示例

```json
{
  "status": "ok",
  "service": "TradeArk",
  "version": "<display-version>",
  "base_version": "<base-version>",
  "build_timestamp_utc": "2026-05-10T12:00:00Z",
  "embedded_ui": true,
  "timestamp": "2026-05-10T12:00:01Z"
}
```

## 響應欄位

| 欄位 | 型別 | 說明 |
| --- | --- | --- |
| `status` | string | 執行器正常執行時固定為 `ok` |
| `service` | string | 當前服務標識，現階段返回 `TradeArk` |
| `version` | string | 面向使用者展示的版本號 |
| `base_version` | string | 基礎應用版本號 |
| `build_timestamp_utc` | string 或 null | 編譯時寫入二進位制的構建時間 |
| `embedded_ui` | boolean | 當前二進位制是否內建本地 UI 資源 |
| `timestamp` | string | 本次響應生成時間，ISO 8601 UTC |

## 說明

- 安裝後、重啟後、服務恢復後，都應該先呼叫這個介面。
- `GET /` 開啟 Web 介面。自動化健康檢查應請求 `GET /health`。
