# POST /set-leverage

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/set-leverage/)

Setzen Sie die Laufschirm für ein Swap-Symbol.

## Anfragetext

| Feld | Erforderlich | Bedeutung |
| --- | --- | --- |
| `exchange` | Ja | Wechseln Slug |
| `symbol` | Ja | Schwank Symbol |
| `leverage` | Ja | Zielleiter |
| `margin_mode` | Optional | erforderlich durch OKX in der Praxis; `cross` oder `isolated` |
| `api_key` / `secret_key` | Ja | Direktverträglichkeiten |
| `passphrase` | Bedingte | erforderlich für OKX und Bitget |
| `testnet` | Optional | Demo oder Testnet |

## Antwort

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

## Notizen

- Anfragen über die lokalen Sicherheitsgrenze werden abgelehnt, bevor sie den Austausch erreichen.
- Der Standortsicherheits-Cape ist `100`durch kontrolliert `TRADEARK_MAX_LOCAL_LEVERAGE`.
- Die Tür nutzt `leverage=0` Interne zu repräsentieren Cross Mode.
