# GET /balances

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/balances/)

単一のアカウントで交換する場合、ポットとフューチャーは同じコラテルプールを記述することができます。

## クエリパラメーター

| パラメーター | 必須 | 説明 |
| --- | --- | --- |
| `exchange` | はい | `okx`, `binance`, `bitget`, `gate`あるいは `bybit` |
| `account_id` | 推奨 | 保存アカウント UUID |
| `api_key` | 条件 | 必要時 `account_id` 使われていない |
| `secret_key` | 条件 | 必要時 `account_id` 使われていない |
| `passphrase` | 条件 | 必要とされる OKX で、 Bitget 直接認証 |
| `testnet` | 任意 | デモ・テストネット |

## 例

```bash
curl -G http://127.0.0.1:38182/balances \
  --data-urlencode "exchange=okx" \
  --data-urlencode "account_id=ACCOUNT_UUID"
```

## 答え

```json
{
  "success": true,
  "data": {
    "exchange": "OKX",
    "spot": [
      { "currency": "USDT", "available": "1200", "frozen": "0", "total": "1200" }
    ],
    "futures": [
      { "currency": "USDT", "available": "1200", "frozen": "0", "total": "1200" }
    ],
    "unified": true
  }
}
```

## バランスフィールド

| フィールド | 説明 |
| --- | --- |
| `currency` | 資産コードは、 `USDT` |
| `available` | 自由バランス |
| `frozen` | バランス閉鎖 |
| `total` | `available + frozen` |

## ノート

- `unified=true` つまり、交換は、スポットとフューチュアのための共通コラテルプールを使用します。
- Binance 別々の場所と未来の財布を保ち、両方のライトが異なる可能性があります。
