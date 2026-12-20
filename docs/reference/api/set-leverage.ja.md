# POST /set-leverage

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/set-leverage/)

Sets the leverage for one swap symbol.

## リクエスト本文

| フィールド | 必須 | 説明 |
| --- | --- | --- |
| `exchange` | はい | 交換スルー |
| `symbol` | はい | シンボル交換 |
| `leverage` | はい | ターゲットリフレッシュ |
| `margin_mode` | 任意 | 必要とされる OKX 実践中; `cross` あるいは `isolated` |
| `api_key` / `secret_key` | はい | 直接認証 |
| `passphrase` | 条件 | 必要とされる OKX で、 Bitget |
| `testnet` | 任意 | デモ・テストネット |

## 答え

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

## ノート

- 現地の安全制限を超える要請は、交換に到達する前に拒否されます。
- 地元の安全保障は、 `100`コントロールされた `TRADEARK_MAX_LOCAL_LEVERAGE`.
- ゲート使用 `leverage=0` 内部はクロスモード。
