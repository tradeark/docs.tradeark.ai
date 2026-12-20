# POST /place-order

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/place-order/)

場所・スワップ・オーダー `/order` 同じ名称を呼ぶアリスです。

## リクエスト本文

| フィールド | 必須 | 説明 |
| --- | --- | --- |
| `exchange` | はい | 交換スルー |
| `symbol` | はい | 貿易カップルは、 `BTCUSDT` あるいは `BTC/USDT` |
| `asset_type` | はい | `spot` あるいは `swap` |
| `side` | はい | `buy` あるいは `sell` |
| `quantity` | はい | 注文サイズ |
| `quantity_unit` | 任意 | `base` あるいは `exchange` |
| `order_type` | 任意 | 欠陥は `market`使用する `limit` 休憩の命令 |
| `price` | 条件 | 必要時 `order_type=limit` |
| `leverage` | 任意 | スイッチ、デフォルト `1` |
| `margin_mode` | 任意 | `cross` あるいは `isolated` |
| `position_side` | 任意 | `long` あるいは `short` ヘッジモードスワップアカウント |
| `action` | 任意 | `open` あるいは `close` |
| `trigger_price` | 任意 | 条件入場料のトリガー |
| `trigger_direction` | 任意 | `above` あるいは `below` |
| `auto_reverse` | 任意 | `1` 開く前に逆側を閉じる。 |
| `account_id` | 推奨 | 保存アカウント UUID |
| `api_key` / `secret_key` | 条件 | 直接認証時 `account_id` 使われていない |
| `passphrase` | 条件 | 必要とされる OKX で、 Bitget 直接認証 |
| `testnet` | 任意 | デモ・テストネット |

## 例

```bash
curl -X POST http://127.0.0.1:38182/place-order \
  -H "Content-Type: application/json" \
  -d '{
    "exchange": "bybit",
    "symbol": "BTCUSDT",
    "asset_type": "swap",
    "side": "buy",
    "action": "open",
    "quantity": 0.001,
    "quantity_unit": "base",
    "leverage": 3,
    "order_type": "market",
    "account_id": "ACCOUNT_UUID",
    "testnet": true
  }'
```

## 答え

```json
{
  "success": true,
  "data": {
    "success": true,
    "order_id": "1234567890",
    "exchange": "Bybit",
    "symbol": "BTCUSDT",
    "side": "buy",
    "quantity": "0.001",
    "message": null
  }
}
```

## ノート

- いつ `account_id` 存在している場合、失われたクレジットは保存されたアカウントから記入されます。
- `trigger_price` さらに `trigger_direction` 条件付き入場注文をサポートされた交換に要求する。
- 失敗回復 `success=false` 読めやすい `error` メッセージ
