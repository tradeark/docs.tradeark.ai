# Riferimento API

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/)

Inizia con [GET /health](api/health.md)Poi leggi a [Il mercato snapshot](api/market-ticker.md)Scopri i punti di fine secondo il metodo o la strada qui sotto.

## Mappa di fine

<div class="api-directory" markdown="1">

### Servizio e salute

- [GET /health](api/health.md)

### Leggi anche APIs

- [GET /positions](api/positions.md)
- [GET /balances](api/balances.md)
- [GET /orders-history](api/orders-history.md)
- [GET /positions-history](api/positions-history.md)
- [GET /open-orders](api/open-orders.md)
- [GET /open-tpsl-orders](api/open-tpsl-orders.md)

### Il trading scrive APIs

- [POST /place-order](api/place-order.md)
- [POST /cancel-order](api/cancel-order.md)
- [POST /cancel-open-orders](api/cancel-open-orders.md)
- [POST /close-all](api/close-all.md)
- [POST /set-leverage](api/set-leverage.md)
- [POST /set-margin-mode](api/set-margin-mode.md)
- [POST /set-tpsl](api/set-tpsl.md)
- [POST /cancel-tpsl](api/cancel-tpsl.md)

### Contati e impostazioni locali

- [GET/POST /accounts](api/accounts.md)
- [PUT/DELETE /accounts/:id](api/account-by-id.md)
- [POST /accounts/test](api/account-test.md)
- [GET /accounts/:id/test](api/account-by-id-test.md)
- [GET/POST /settings/ai](api/settings-ai.md)
- [GET/POST /settings/bots](api/settings-bots.md)

### I dati di mercato e AI

- [GET /market/symbols](api/market-symbols.md)
- [GET /market/ticker](api/market-ticker.md)
- [GET /market/tickers](api/market-tickers.md)
- [GET /market/klines](api/market-klines.md)
- [WS /ws/klines](api/ws-klines.md)
- [POST /ai/proxy](api/ai-proxy.md)

</div>

## Studio e fuoco

| In studio | Il punto finale |
| --- | --- |
| Trova un simbolo | [GET /market/symbols](api/market-symbols.md) |
| Cambiare il calendario | [Le candele storiche](api/market-klines.md) · [aggiornamento live](api/ws-klines.md) |
| Verifica dei conti e degli attivi | [Conti](api/accounts.md) · [Saldi](api/balances.md) |
| Recensione delle posizioni e degli ordini | [Posizioni](api/positions.md) · [Ordini regolari](api/open-orders.md) · [TP/SL](api/open-tpsl-orders.md) |

!!! note "Connecting an AI client"
    Verifica del contenuto e delle autorizzazioni [Firewall IA](../guides/ai-firewall.md) → **Accesso IA**Le richieste di API devono identificare il conto target indipendentemente dalle scatole del pannello di ordine.

## Indirizzo base

In caso di errore, l’esecutore locale elenca:

```text
http://127.0.0.1:38182
```

WebSocket Il mercato streaming utilizza lo stesso host:

```text
ws://127.0.0.1:38182/ws/klines
```

## Modello di autenticazione

I punti finali di lettura e i punti finali di scrittura del trading supportano due stili di credenza:

1. Preferito da: inviare `account_id` per un account che è già salvato nell'UI locale.
2. Per la credenzialità diretta, utilizzare un punto di fine che accetta una JSON Mantenere le chiavi fuori dagli URL per evitare di esponerle nella storia del browser o nei log proxy.

Dettagli di contratto:

- `exchange` è ancora richiesto sintattici dalla forma di richiesta anche quando `account_id` è presente.
- Dopo la ricerca del conto, il conto salvato `exchange` e `testnet` I valori diventano autoritarie.
- `passphrase` È necessario solo per OKX e Bitget.

## Campi di richiesta comuni

| Campo | Significato |
| --- | --- |
| `exchange` | `okx`, `binance`, `bitget`, `gate`o `bybit` |
| `asset_type` | `spot` o `swap` |
| `symbol` | `BTCUSDT`, `BTC/USDT`Simili simboli di scambio |
| `account_id` | UUID Ritorno da `/accounts` Dopo aver risparmiato un conto |
| `api_key` / `secret_key` | Scambio di credenziali |
| `passphrase` | Scambio di passaporti per OKX e Bitget |
| `testnet` | `true` per la demo o testnet quando supportato; omesso o `false` per vivere |
| `quantity_unit` | `base` o `exchange`• quando il volume di ordine differisce in cambio |

## Risponsori Convenzioni

Le famiglie di punti finali differenti utilizzano un contenitore di risposta leggermente diverso:

- La maggior parte dei punti finali di lettura e il trading scrivono i punti finali `ApiResponse<T>`.
- `/health` Il ritorno di Raw JSON senza `success` o `data` Il battesimo.
- `/accounts`, `/settings/*`e `/market/*` Ritorno specifico JSON Le forme .
- `/ai/proxy` Passare attraverso il codice di stato e corpo in alto direttamente.

Tipico successo di lavoro:

```json
{
  "success": true,
  "data": { "...": "..." }
}
```

Tipico fallimento di un’altra:

```json
{
  "success": false,
  "error": "human-readable error message"
}
```

## Ordine di integrazione raccomandato

!!! tip "Recommended local integration flow"
    1. Inizia con [GET /health](api/health.md) Per confermare che il servizio locale è in corso.
    2. Utilizzare i conti salvati da [/ Accoti](api/accounts.md) Quando puoi
    3. Leggi il testo con [GET /balances](api/balances.md), [GET /positions](api/positions.md)e [GET /orders-history](api/orders-history.md).
    4. Poi si scrivono i punti finali come [POST /place-order](api/place-order.md) e [POST /set-tpsl](api/set-tpsl.md).
