# GET /open-orders

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/open-orders/)

非TP/SL オーダーを現在返信しています. オプションで、アセットタイプとシンボルによってフィルタリングできます。

## クエリパラメーター

| パラメーター | 必須 | 説明 |
| --- | --- | --- |
| `exchange` | はい | 交換スルー |
| `account_id` | 推奨 | 保存アカウント UUID |
| `api_key` / `secret_key` | 条件 | 直接認証時 `account_id` 使われていない |
| `passphrase` | 条件 | 必要とされる OKX で、 Bitget 直接認証 |
| `testnet` | 任意 | デモ・テストネット |
| `asset_type` | 任意 | `spot` あるいは `swap` |
| `symbol` | 任意 | Filter one symbol |

## レスポンス項目

| フィールド | 説明 |
| --- | --- |
| `order_id` | 交換ID |
| `symbol` | 変換標準化 |
| `order_type` | `market` あるいは `limit` |
| `order_kind` | `regular` あるいは `conditional` 提供されたとき |
| `side` | `buy` あるいは `sell` |
| `price` | 価格制限、もし |
| `trigger_price` | 条件入場料のトリガー |
| `quantity` | 要求量 |
| `filled_quantity` | すでに満たされた量 |
| `status` | オープンオーダー |
| `asset_type` | `spot` あるいは `swap` |
| `position_side` | `long`, `short`あるいはゼロ |
| `created_at` | ISO 8601 UTC タイムステンプ |

## ノート

- 使用 [POST /cancel-order](cancel-order.md) で、 `order_id` to cancel one row.
- 条件付き入場注文はこちらからご覧いただけます。 `order_kind=conditional`.
