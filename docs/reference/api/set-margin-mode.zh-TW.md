# POST /set-margin-mode

用於在某個合約交易對上切換全倉或逐倉。

## 請求體欄位

| 欄位 | 必填 | 說明 |
| --- | --- | --- |
| `exchange` | 是 | 交易所標識 |
| `symbol` | 是 | 合約交易對 |
| `margin_mode` | 是 | `cross` 或 `isolated` |
| `leverage` | 可選 | 某些交易所在切換模式時也需要這個槓桿值 |
| `api_key` / `secret_key` | 是 | 直連金鑰 |
| `passphrase` | 條件必填 | OKX 和 Bitget 需要 |
| `testnet` | 可選 | 測試網或模擬盤開關 |

## 說明

- OKX 會把保證金模式和槓桿一起應用。
- Bybit 和 Gate 在切換到逐倉時可能會讀取 `leverage`。
- Bitget 的統一賬戶環境可能會在交易所側直接拒絕這個操作。