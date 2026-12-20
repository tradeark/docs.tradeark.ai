# API-Referenz

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/)

Beginnen Sie mit [GET /health](api/health.md)Dann lesen Sie A [Markt snapshot](api/market-ticker.md).Brücke Endpunkte nach Methode oder Weg unten.

## Endpunkte

<div class="api-directory" markdown="1">

### Service und Gesundheit

- [GET /health](api/health.md)

### Private Lesen APIs

- [GET /positions](api/positions.md)
- [GET /balances](api/balances.md)
- [GET /orders-history](api/orders-history.md)
- [GET /positions-history](api/positions-history.md)
- [GET /open-orders](api/open-orders.md)
- [GET /open-tpsl-orders](api/open-tpsl-orders.md)

### Handel schreibt APIs

- [POST /place-order](api/place-order.md)
- [POST /cancel-order](api/cancel-order.md)
- [POST /cancel-open-orders](api/cancel-open-orders.md)
- [POST /close-all](api/close-all.md)
- [POST /set-leverage](api/set-leverage.md)
- [POST /set-margin-mode](api/set-margin-mode.md)
- [POST /set-tpsl](api/set-tpsl.md)
- [POST /cancel-tpsl](api/cancel-tpsl.md)

### Konten und lokalen Einstellungen

- [GET/POST /accounts](api/accounts.md)
- [PUT/DELETE /accounts/:id](api/account-by-id.md)
- [POST /accounts/test](api/account-test.md)
- [GET /accounts/:id/test](api/account-by-id-test.md)
- [GET/POST /settings/ai](api/settings-ai.md)
- [GET/POST /settings/bots](api/settings-bots.md)

### Marktdaten und AI

- [GET /market/symbols](api/market-symbols.md)
- [GET /market/ticker](api/market-ticker.md)
- [GET /market/tickers](api/market-tickers.md)
- [GET /market/klines](api/market-klines.md)
- [WS /ws/klines](api/ws-klines.md)
- [POST /ai/proxy](api/ai-proxy.md)

</div>

## Studio und das Feuer

| In der Studio | Endpunkt |
| --- | --- |
| Finden Sie ein Symbol | [GET /market/symbols](api/market-symbols.md) |
| Ändern Sie das Zeitplan | [Historische Kerzen](api/market-klines.md) · [Live Updates](api/ws-klines.md) |
| Überprüfen Sie Konten und Vermögenswerte | [Konten](api/accounts.md) · [Guthaben](api/balances.md) |
| Überprüfung der Positionen und Bestellungen | [Positionen](api/positions.md) · [Regelmäßige Bestellungen](api/open-orders.md) · [TP/SL](api/open-tpsl-orders.md) |

!!! note "Connecting an AI client"
    Überprüfen Sie den Account und die Genehmigungen unter [KI-Firewall](../guides/ai-firewall.md) → **KI-Zugriff**API-Anfragen müssen das Zielkonto unabhängig von den Kontrollkasten im Auftragsspannel identifizieren.

## Basisadresse

Nach Vorabgabe wird der lokale Exekutor auf:

```text
http://127.0.0.1:38182
```

WebSocket Der Streamingmarkt verwendet den gleichen Host:

```text
ws://127.0.0.1:38182/ws/klines
```

## Authentikmodell

Private Lesepunkte und Trading-Schriftpunkte unterstützen zwei Akkreditiestypen:

1. Vorlieben: Send `account_id` für einen Konto, der bereits im lokalen UI gespeichert ist.
2. Für direkte Bestätigungen verwenden Sie einen Endpunkt, der eine JSON Keine URLs halten, um sie in Browser-Historie oder Proxy-Logos zu enthüllen.

Wichtige Vertragsdetails:

- `exchange` ist noch syntaxisch durch die Forme der Anfrage erforderlich, auch wenn `account_id` ist vorhanden.
- Nach der Suche nach dem gespeicherten Konto `exchange` und `testnet` Die Werte werden autorisiert.
- `passphrase` Es ist nur erforderlich, OKX und Bitget.

## Gemeinsame Anfragefelder

| Feld | Bedeutung |
| --- | --- |
| `exchange` | `okx`, `binance`, `bitget`, `gate`oder `bybit` |
| `asset_type` | `spot` oder `swap` |
| `symbol` | `BTCUSDT`, `BTC/USDT`und ähnliche Austauschsymbole |
| `account_id` | UUID zurückgegeben von `/accounts` Nach dem Ersparieren eines Kontos |
| `api_key` / `secret_key` | Direkt Austauschkreditials |
| `passphrase` | Wechselpass für OKX und Bitget |
| `testnet` | `true` für die Demo oder Testnet, wenn unterstützt wird; vermisst oder `false` für Live |
| `quantity_unit` | `base` oder `exchange`• verwendet, wenn die Bestellgröße von Semantik abweicht |

## Antwort Konventionen

Verschiedene Endpunktsfamilien verwenden leicht unterschiedliche Reaktionsverpackungen:

- Die meisten privaten Lesepunkte und Handel schreiben Endpunkte zurück `ApiResponse<T>`.
- `/health` Rückkehr rauen JSON ohne `success` oder `data` Wärme zu
- `/accounts`, `/settings/*`und `/market/*` Rückkehrspezifisch JSON Formeln
- `/ai/proxy` Sie überträgt den Statuscode und den Körper direkt.

Typische Erfolgsgeschäfte:

```json
{
  "success": true,
  "data": { "...": "..." }
}
```

Typische Verletzungen:

```json
{
  "success": false,
  "error": "human-readable error message"
}
```

## Empfohlene Integrationsordnung

!!! tip "Recommended local integration flow"
    1. Beginnen Sie mit [GET /health](api/health.md) Um zu bestätigen, dass die lokale Dienstleistung funktioniert.
    2. Verwenden Sie gespeicherte Konten von [/ Konten](api/accounts.md) Wenn du kannst.
    3. Lesen Sie Zugang mit [GET /balances](api/balances.md), [GET /positions](api/positions.md)und [GET /orders-history](api/orders-history.md).
    4. Dann schreibe ich Endpunkte wie [POST /place-order](api/place-order.md) und [POST /set-tpsl](api/set-tpsl.md).
