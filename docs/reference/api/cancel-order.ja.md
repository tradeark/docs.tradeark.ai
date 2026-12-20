# POST /cancel-order

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/cancel-order/)

オープンな非TP/SLオーダーをキャンセルします。

## リクエスト本文

| フィールド | 必須 | 説明 |
| --- | --- | --- |
| `exchange` | はい | 交換スルー |
| `symbol` | はい | オリジナルオーダーのシンボル |
| `asset_type` | はい | `spot` あるいは `swap` |
| `order_id` | はい | 返品のID `/place-order` あるいはリスト `/open-orders` |
| `order_kind` | 任意 | `regular` あるいは `conditional` |
| `account_id` | 推奨 | 保存アカウント UUID |
| `api_key` / `secret_key` | 条件 | 直接認証時 `account_id` 使われていない |
| `passphrase` | 条件 | 必要とされる OKX で、 Bitget 直接認証 |
| `testnet` | 任意 | デモ・テストネット |

## 答え

```json
{
  "success": true,
  "data": {
    "exchange": "OKX",
    "symbol": "SOL-USDT-SWAP",
    "order_id": "3500631285938315264"
  }
}
```

## ノート

- 使用 `order_kind=conditional` キャンセルが発生した場合、入力コマンドは [GET /open-orders](open-orders.md).
- TP/SL オーダーは別の端点を使用します。 [POST /cancel-tpsl](cancel-tpsl.md).
