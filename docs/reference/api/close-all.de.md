# POST /close-all

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/close-all/)

Schließt Positionen oder liquidiert die Spot-Handels für ein Symbol oder für den gesamten ausgewählten Vermögenstyp.

## Anfragetext

| Feld | Erforderlich | Bedeutung |
| --- | --- | --- |
| `exchange` | Ja | Wechseln Slug |
| `asset_type` | Ja | `spot` oder `swap` |
| `symbol` | Optional | Verpassen Sie alles unter der ausgewählten `asset_type` |
| `account_id` | Empfohlen | Sparen Konto UUID |
| `api_key` / `secret_key` | Bedingte | Direktvertreter, wenn `account_id` nicht verwendet |
| `passphrase` | Bedingte | erforderlich für OKX und Bitget mit direkten Glaubenswürdigkeiten |
| `testnet` | Optional | Demo oder Testnet |

## Antwort

Die Antwort ist `ApiResponse<Vec<OrderResponse>>`Eine Reihe pro generierte nahe.

## Notizen

- Wann `symbol` ist vernachlässigt, versucht der Täter, jede qualifizierte Position zu schließen oder für diese Art von Vermögenswert zu halten.
- Spot Cleaning kann noch kleine Staubbalanzen wegen Gebühren oder minimalen Schritte im Austausch hinterlassen.
