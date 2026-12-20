# GET /positions

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/positions/)

Returns the currently open swap positions for one exchange account. This endpoint is for contract positions only and does not include balances.

## クエリパラメーター

| パラメーター | 必須 | 説明 |
| --- | --- | --- |
| `exchange` | はい | `okx`, `binance`, `bitget`, `gate`あるいは `bybit` |
| `account_id` | 推奨 | 保存アカウント UUID原料より優先 |
| `api_key` | 条件 | 必要時 `account_id` 使われていない |
| `secret_key` | 条件 | 必要時 `account_id` 使われていない |
| `passphrase` | 条件 | 必要とされる OKX で、 Bitget 直接認証を使用する場合 |
| `testnet` | 任意 | `true` デモやテストネットで、生きる |

## 例

```bash
curl -G http://127.0.0.1:38182/positions \
  --data-urlencode "exchange=bybit" \
  --data-urlencode "account_id=ACCOUNT_UUID" \
  --data-urlencode "testnet=true"
```

## 答え

```json
{
  "success": true,
  "data": {
    "exchange": "Bybit",
    "positions": [
      {
        "symbol": "BTCUSDT",
        "side": "long",
        "size": "0.01",
        "entry_price": "64000",
        "mark_price": "64210",
        "liquidation_price": "61234",
        "unrealized_pnl": "2.10",
        "leverage": 5,
        "margin_mode": "cross"
      }
    ]
  }
}
```

## ポジションフィールド

| フィールド | 説明 |
| --- | --- |
| `symbol` | 交換契約の標準化 |
| `side` | `long` あるいは `short` |
| `size` | ポジションサイズ |
| `entry_price` | 入場料平均 |
| `mark_price` | 現時点での価格は、交換が提供する場合 |
| `liquidation_price` | リクエスト価格は利用可能 |
| `unrealized_pnl` | 現行未実の利益または損失 |
| `leverage` | 適用リバージョン |
| `margin_mode` | `cross` あるいは `isolated` |

## ノート

- `exchange` 使用する場合でも必要です。 `account_id`保存されたアカウントの交換は、検索後に適用されます。
- ポイントはここに返されません。 [GET /balances](balances.md) 財布のバランス
