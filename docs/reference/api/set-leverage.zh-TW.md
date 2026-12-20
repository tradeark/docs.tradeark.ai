# POST /set-leverage

用於給某個合約交易對設定槓桿。

## 請求體欄位

| 欄位 | 必填 | 說明 |
| --- | --- | --- |
| `exchange` | 是 | 交易所標識 |
| `symbol` | 是 | 合約交易對 |
| `leverage` | 是 | 目標槓桿 |
| `margin_mode` | 可選 | 實際上 OKX 需要傳；取值 `cross` 或 `isolated` |
| `api_key` / `secret_key` | 是 | 直連金鑰 |
| `passphrase` | 條件必填 | OKX 和 Bitget 需要 |
| `testnet` | 可選 | 測試網或模擬盤開關 |

## 響應示例

```json
{
  "success": true,
  "data": {
    "exchange": "OKX",
    "symbol": "SOL-USDT-SWAP",
    "leverage": 10
  }
}
```

## 說明

- 超過本地安全上限的請求會在發往交易所之前被拒絕。
- 當前預設本地安全上限是 `100`，可透過 `TRADEARK_MAX_LOCAL_LEVERAGE` 調整。
- Gate 內部會用 `leverage=0` 表示全倉模式。