# GET /health

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/health/)

Verifica la disponibilità del servizio locale. `GET /api/health` Ritorna la stessa risposta sanitaria.

## Richiesta

Nessun parametri di richiesta, nessun corpo di richiesta e nessuna autenticazione.

## Esempio

```bash
curl -fsS http://127.0.0.1:38182/health
```

## Risposta

```json
{
  "status": "ok",
  "service": "TradeArk",
  "version": "<display-version>",
  "base_version": "<base-version>",
  "build_timestamp_utc": "2026-05-10T12:00:00Z",
  "embedded_ui": true,
  "timestamp": "2026-05-10T12:00:01Z"
}
```

## Campi della risposta

| Campo | Tipo | Significato |
| --- | --- | --- |
| `status` | String | `ok` Quando l’esecutore è |
| `service` | String | Il servizio di identificazione; oggi si riferisce `TradeArk` |
| `version` | String | Versione di display facciale |
| `base_version` | String | Versione di base |
| `build_timestamp_utc` | String o zero | Creare il timestamp inserito nel binario |
| `embedded_ui` | Il booleano | Se il binario include gli attivi UI locali |
| `timestamp` | String | Il tempo di risposta in ISO 8601 UTC |

## Nota

- Utilizzare questo punto di fine prima dopo l'installazione, il ripristino o la recupera del servizio.
- `GET /` Apri l’interfaccia web. `GET /health` per i controlli automatizzati.
