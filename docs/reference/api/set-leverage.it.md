# POST /set-leverage

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/api/set-leverage/)

Il segno di un singolo simbolo.

## Corpo della richiesta

| Campo | Obbligatorio | Significato |
| --- | --- | --- |
| `exchange` | Sì | Scambio di slug |
| `symbol` | Sì | Il simbolo di Swap |
| `leverage` | Sì | L’obiettivo di leverage |
| `margin_mode` | Facoltativo | richiesto da OKX in pratica; `cross` o `isolated` |
| `api_key` / `secret_key` | Sì | Credenziali diretti |
| `passphrase` | Condizionato | Necessario per OKX e Bitget |
| `testnet` | Facoltativo | Il test o il bandiera |

## Risposta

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

## Nota

- Le richieste al di sopra del limite di sicurezza locale sono respinte prima che raggiungano il cambio.
- Il cavo di sicurezza locale è `100`controllato da `TRADEARK_MAX_LOCAL_LEVERAGE`.
- Utilizzo di porta `leverage=0` Interni per rappresentare la modalità crociata.
