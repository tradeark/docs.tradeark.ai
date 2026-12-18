# API reference

Start with [GET /health](api/health.md), then read a [market snapshot](api/market-ticker.md). Browse endpoints by method or path below.

## Endpoint map

<div class="api-directory" markdown="1">

### Service and health

- [GET /health](api/health.md)

### Private read APIs

- [GET /positions](api/positions.md)
- [GET /balances](api/balances.md)
- [GET /orders-history](api/orders-history.md)
- [GET /positions-history](api/positions-history.md)
- [GET /open-orders](api/open-orders.md)
- [GET /open-tpsl-orders](api/open-tpsl-orders.md)

### Trading write APIs

- [POST /place-order](api/place-order.md)
- [POST /cancel-order](api/cancel-order.md)
- [POST /cancel-open-orders](api/cancel-open-orders.md)
- [POST /close-all](api/close-all.md)
- [POST /set-leverage](api/set-leverage.md)
- [POST /set-margin-mode](api/set-margin-mode.md)
- [POST /set-tpsl](api/set-tpsl.md)
- [POST /cancel-tpsl](api/cancel-tpsl.md)

### Accounts and local settings

- [GET/POST /accounts](api/accounts.md)
- [PUT/DELETE /accounts/:id](api/account-by-id.md)
- [POST /accounts/test](api/account-test.md)
- [GET /accounts/:id/test](api/account-by-id-test.md)
- [GET/POST /settings/ai](api/settings-ai.md)
- [GET/POST /settings/bots](api/settings-bots.md)

### Market data and AI

- [GET /market/symbols](api/market-symbols.md)
- [GET /market/ticker](api/market-ticker.md)
- [GET /market/tickers](api/market-tickers.md)
- [GET /market/klines](api/market-klines.md)
- [WS /ws/klines](api/ws-klines.md)
- [POST /ai/proxy](api/ai-proxy.md)

</div>

## Studio and the API

| In Studio | Endpoint |
| --- | --- |
| Find a symbol | [GET /market/symbols](api/market-symbols.md) |
| Change the chart timeframe | [Historical candles](api/market-klines.md) · [Live updates](api/ws-klines.md) |
| Check accounts and assets | [Accounts](api/accounts.md) · [Balances](api/balances.md) |
| Review positions and orders | [Positions](api/positions.md) · [Regular orders](api/open-orders.md) · [TP/SL](api/open-tpsl-orders.md) |

!!! note "Connecting an AI client"
    Check account scope and permissions under [AI Firewall](../guides/ai-firewall.md) → **AI Call Guard**. API requests must identify the target account independently of the checkboxes in the order panel.

## Base address

By default, the local executor listens on:

```text
http://127.0.0.1:38182
```

WebSocket market streaming uses the same host:

```text
ws://127.0.0.1:38182/ws/klines
```

## Authentication model

Private read endpoints and trading write endpoints support two credential styles:

1. Preferred: send `account_id` for an account that is already saved in the local UI.
2. For direct credentials, use an endpoint that accepts a JSON body. Keep keys out of URLs to avoid exposing them in browser history or proxy logs.

Important contract detail:

- `exchange` is still syntactically required by the request shape even when `account_id` is present.
- After account lookup, the saved account's `exchange` and `testnet` values become authoritative.
- `passphrase` is required only for OKX and Bitget.

## Common request fields

| Field | Meaning |
| --- | --- |
| `exchange` | `okx`, `binance`, `bitget`, `gate`, or `bybit` |
| `asset_type` | `spot` or `swap` |
| `symbol` | `BTCUSDT`, `BTC/USDT`, and similar exchange symbols |
| `account_id` | UUID returned by `/accounts` after saving an account |
| `api_key` / `secret_key` | Direct exchange credentials |
| `passphrase` | Exchange passphrase for OKX and Bitget |
| `testnet` | `true` for demo or testnet when supported; omitted or `false` for live |
| `quantity_unit` | `base` or `exchange`; used when order size semantics differ by exchange |

## Response conventions

Different endpoint families use slightly different response envelopes:

- Most private read endpoints and trading write endpoints return `ApiResponse<T>`.
- `/health` returns raw JSON without `success` or `data` wrapping.
- `/accounts`, `/settings/*`, and `/market/*` return route-specific JSON shapes.
- `/ai/proxy` passes through the upstream status code and body directly.

Typical wrapped success:

```json
{
  "success": true,
  "data": { "...": "..." }
}
```

Typical wrapped failure:

```json
{
  "success": false,
  "error": "human-readable error message"
}
```

## Recommended integration order

!!! tip "Recommended local integration flow"
    1. Start with [GET /health](api/health.md) to confirm the local service is running.
    2. Use saved accounts from [/accounts](api/accounts.md) when you can.
    3. Validate read access with [GET /balances](api/balances.md), [GET /positions](api/positions.md), and [GET /orders-history](api/orders-history.md).
    4. Only then move on to write endpoints such as [POST /place-order](api/place-order.md) and [POST /set-tpsl](api/set-tpsl.md).
