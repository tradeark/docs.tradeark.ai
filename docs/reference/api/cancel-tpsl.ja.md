# POST /cancel-tpsl

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/cancel-tpsl/)

TPおよび/またはSL保護をキャンセル `/set-tpsl`.

## リクエスト本文

| フィールド | 必須 | 説明 |
| --- | --- | --- |
| `exchange` | はい | 交換スルー |
| `symbol` | はい | 保護シンボル |
| `asset_type` | はい | `spot` あるいは `swap` |
| `position_side` | 任意 | 交換が必要な場合のヘッジモード |
| `take_profit_order_id` | 条件 | 足のID |
| `stop_loss_order_id` | 条件 | 足のID |
| `account_id` | 推奨 | 保存アカウント UUID |
| `api_key` / `secret_key` | 条件 | 直接認証時 `account_id` 使われていない |
| `passphrase` | 条件 | 必要とされる OKX で、 Bitget 直接認証 |
| `testnet` | 任意 | デモ・テストネット |

## ノート

- For most exchanges, at least one order ID is required.
- Bybit スワップは例外です:トレーダーは、明確な注文IDなしでポジションレベルのクリーニングを可能にします。
