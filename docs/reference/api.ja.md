# API リファレンス

> 機械翻訳です。取引の前に英語の原文をご確認ください。 [English](https://docs.tradeark.ai/reference/api/)

始まる [GET /health](api/health.md)読む A [市場のスナップショット](api/market-ticker.md)方法または下のコースで終了点を閲覧します。

## 最終地図

<div class="api-directory" markdown="1">

### サービスと健康

- [GET /health](api/health.md)

### プライベートレッスンAP

- [GET /positions](api/positions.md)
- [GET /balances](api/balances.md)
- [GET /orders-history](api/orders-history.md)
- [GET /positions-history](api/positions-history.md)
- [GET /open-orders](api/open-orders.md)
- [GET /open-tpsl-orders](api/open-tpsl-orders.md)

### トレーディングはAPI

- [POST /place-order](api/place-order.md)
- [POST /cancel-order](api/cancel-order.md)
- [POST /cancel-open-orders](api/cancel-open-orders.md)
- [POST /close-all](api/close-all.md)
- [POST /set-leverage](api/set-leverage.md)
- [POST /set-margin-mode](api/set-margin-mode.md)
- [POST /set-tpsl](api/set-tpsl.md)
- [POST /cancel-tpsl](api/cancel-tpsl.md)

### 会計と地元の設定

- [GET/POST /accounts](api/accounts.md)
- [PUT/DELETE /accounts/:id](api/account-by-id.md)
- [POST /accounts/test](api/account-test.md)
- [GET /accounts/:id/test](api/account-by-id-test.md)
- [GET/POST /settings/ai](api/settings-ai.md)
- [GET/POST /settings/bots](api/settings-bots.md)

### 市場データとAI

- [GET /market/symbols](api/market-symbols.md)
- [GET /market/ticker](api/market-ticker.md)
- [GET /market/tickers](api/market-tickers.md)
- [GET /market/klines](api/market-klines.md)
- [WS /ws/klines](api/ws-klines.md)
- [POST /ai/proxy](api/ai-proxy.md)

</div>

## スタジオと火

| スタジオで | 最終点 |
| --- | --- |
| シンボルを見つける | [GET /market/symbols](api/market-symbols.md) |
| タイムフレームの変更 | [歴史的なろうそく](api/market-klines.md) · [ライブ更新](api/ws-klines.md) |
| 会計と資産をチェック | [口座](api/accounts.md) · [残高](api/balances.md) |
| ポジションとオーダーを検討 | [建玉](api/positions.md) · [定期注文](api/open-orders.md) · [TP/SL](api/open-tpsl-orders.md) |

!!! note "Connecting an AI client"
    会計の範囲と許可をチェック [AI ファイアウォール](../guides/ai-firewall.md) → **AI アクセス**API リクエストは、オーダーパネル内のチェックボックスから独立してターゲットアカウントを識別する必要があります。

## ベースアドレス

既定の場合、地元の執行者は以下を記録します。

```text
http://127.0.0.1:38182
```

WebSocket ストリーミングは同じホストを使用しています。

```text
ws://127.0.0.1:38182/ws/klines
```

## オートティクスモデル

Private read endpoints and trading write endpoints support two credential styles:

1. 好きな:送信 `account_id` すでに現地のUIで保存されているアカウントのために。
2. 直接認証の場合、受信するエンドポイントを使用します。 JSON キーをURLから削除して、ブラウザの歴史やプロキシのログに表示されるのを避ける。

重要な契約:

- `exchange` 要望の形で、まだ合成的に要求されている場合でも `account_id` 存在する。
- 会計を保存した後、 `exchange` で、 `testnet` 価値観は権威的になる。
- `passphrase` 必要はただの OKX で、 Bitget.

## 一般要求フィールド

| フィールド | 説明 |
| --- | --- |
| `exchange` | `okx`, `binance`, `bitget`, `gate`あるいは `bybit` |
| `asset_type` | `spot` あるいは `swap` |
| `symbol` | `BTCUSDT`, `BTC/USDT`同様の交換シンボル |
| `account_id` | UUID 返す → `/accounts` 口座を保存した後 |
| `api_key` / `secret_key` | 直接交換信号 |
| `passphrase` | パスワード交換 OKX で、 Bitget |
| `testnet` | `true` デモまたはテストネットでサポートされ、無視された場合 `false` 生きるために |
| `quantity_unit` | `base` あるいは `exchange`注文サイズが交換によって異なる場合 |

## 回答会議

異なるエンドポイントファミリーは、少し異なる反応包装を使用しています。

- ほとんどの個人読み終点と取引書き終点の返還 `ApiResponse<T>`.
- `/health` ラウド復帰 JSON 無し `success` あるいは `data` 包み込む
- `/accounts`, `/settings/*`で、 `/market/*` 帰路特典 JSON 形状
- `/ai/proxy` トップストリームの状態コードと身体を直接通過します。

典型的な成功:

```json
{
  "success": true,
  "data": { "...": "..." }
}
```

典型的な失敗:

```json
{
  "success": false,
  "error": "human-readable error message"
}
```

## 推奨統合

!!! tip "Recommended local integration flow"
    1. 始まる [GET /health](api/health.md) 現地サービスが実施されていることを確認する。
    2. 保存されたアカウントの使用 [会計](api/accounts.md) できれば
    3. 読書のアクセス [GET /balances](api/balances.md), [GET /positions](api/positions.md)で、 [GET /orders-history](api/orders-history.md).
    4. 最後に、そのようなエンドポイントを書き続ける。 [POST /place-order](api/place-order.md) で、 [POST /set-tpsl](api/set-tpsl.md).
