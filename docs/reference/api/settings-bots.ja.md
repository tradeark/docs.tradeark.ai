# /settings/bots

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/settings-bots/)

ボットの実行時間と設定状態をローカルUIに保存します。

## GET /settings/bots

原料を返す JSON何も保存されていない場合、執行者は現在返還されます。 `null`.

## POST /settings/bots

原料を保管 JSON 体と帰り:

```json
{ "ok": true }
```

## 現状のパイロット

UIは現在、以下のようなボットオブジェクトの数々を書いています。

```json
[
  {
    "id": "bot-1",
    "name": "BTC trend bot",
    "exchange": "bybit",
    "symbol": "BTCUSDT",
    "assetType": "swap",
    "interval": "1h",
    "enabled": true,
    "config": { "mode": "semi_auto", "accountIds": ["ACCOUNT_UUID"] },
    "stats": { "trades": 0, "pnl": 0 },
    "logs": [],
    "runtime": { "state": "idle", "nextAt": null }
  }
]
```

## ノート

- 監督はこの点を無視する。 JSON 完全なボットスケジュールを有効にするわけではありません。
- このルートは、安定した公共自動化APIではなく、地元のUIの持続性を目的としています。
