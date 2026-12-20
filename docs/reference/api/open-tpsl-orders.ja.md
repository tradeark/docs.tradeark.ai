# GET /open-tpsl-orders

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/open-tpsl-orders/)

現時点で、収益と停止の注文を待っている。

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
| `order_id` | TP/SL 注文ID |
| `symbol` | 変換標準化 |
| `tp_trigger_price` | 利益を引き起こす価格 |
| `sl_trigger_price` | ストップ・ロス・トリガー価格 |
| `side` | 閉鎖方向 |
| `quantity` | 保護量またはゼロの完全位置保護 |
| `asset_type` | `spot` あるいは `swap` |
| `position_side` | `long`, `short`あるいはゼロ |
| `created_at` | ISO 8601 UTC タイムステンプ |

## ノート

- 使用 [POST /cancel-tpsl](cancel-tpsl.md) 片足または両足を切断する。
- Bybit TP/SL は位置レベルですので、いくつかの行が無視できます。 `quantity`.
