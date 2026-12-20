# GET /orders-history

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/orders-history/)

注文履歴を返し、資産の種類、シンボル、結果数によってフィルタリングをサポートします。

## クエリパラメーター

| パラメーター | 必須 | 説明 |
| --- | --- | --- |
| `exchange` | はい | 交換スルー |
| `account_id` | 推奨 | 保存アカウント UUID |
| `api_key` / `secret_key` | 条件 | 直接認証時 `account_id` 使われていない |
| `passphrase` | 条件 | 必要とされる OKX で、 Bitget 直接認証 |
| `testnet` | 任意 | デモ・テストネット |
| `asset_type` | 任意 | `spot` あるいは `swap` |
| `symbol` | 任意 | Filter to one symbol |
| `limit` | 任意 | 最大順位:デフォルト `100` |

## 例

```bash
curl -G http://127.0.0.1:38182/orders-history \
  --data-urlencode "exchange=okx" \
  --data-urlencode "account_id=ACCOUNT_UUID" \
  --data-urlencode "asset_type=swap" \
  --data-urlencode "symbol=BTCUSDT" \
  --data-urlencode "limit=50"
```

## レスポンス項目

| フィールド | 説明 |
| --- | --- |
| `order_id` | 交換ID |
| `symbol` | 変換標準化 |
| `side` | `buy` あるいは `sell` |
| `position_side` | `long`, `short`あるいはゼロ |
| `quantity` | 満員量 |
| `price` | 平均価格 |
| `value` | 関税通貨の価値 |
| `fee` / `fee_currency` | 取引料金と料金資産 |
| `leverage` | スイッチの割引、別にゼロ |
| `margin_mode` | `cross`, `isolated`あるいはゼロ |
| `asset_type` | `spot` あるいは `swap` |
| `entry_price` | 入場料は交換が提供する場合 |
| `realized_pnl` | 交換が実現した場合 |
| `order_type` | `market`, `limit`通常の為替値 |
| `created_at` / `filled_at` | ISO 8601 UTC タイムステンプ |

## ノート

- 答えは、まるで `ApiResponse<OrdersHistoryResponse>`.
- 最終回は、現在の注文に基づいて、 [GET /open-orders](open-orders.md).
