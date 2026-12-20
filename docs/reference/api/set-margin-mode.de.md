# POST /set-margin-mode

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/set-margin-mode/)

Es wechseln ein Swap-Symbol zwischen Kreuz und isolierter Marge.

## Anfragetext

| Feld | Erforderlich | Bedeutung |
| --- | --- | --- |
| `exchange` | Ja | Wechseln Slug |
| `symbol` | Ja | Schwank Symbol |
| `margin_mode` | Ja | `cross` oder `isolated` |
| `leverage` | Optional | Verwendung durch Austausch, dass das Paar-Modus mit Liverage ändert |
| `api_key` / `secret_key` | Ja | Direktverträglichkeiten |
| `passphrase` | Bedingte | erforderlich für OKX und Bitget |
| `testnet` | Optional | Demo oder Testnet |

## Notizen

- OKX Margin und Liverage zusammen.
- Bybit Die Tür kann die `leverage` Feld, wenn Sie in isolierte Modus wechseln.
- Bitget Die Einheitlichen Konten können diese Transaktion auf der Wechselebene ablehnen.
