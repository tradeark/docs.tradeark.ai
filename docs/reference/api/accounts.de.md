# /accounts

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/accounts/)

Dieser Weg verwaltsamt die Konto-Liste und die Konto-Erstellung. gespeicherte Konten lassen sich später Anfragen verwenden `account_id` statt der Rohwechsel.

## Speichermodell

Konten werden lokalerweise in einem AES-256-GCM verschlüsselten Datei gespeichert. Die API gibt nur gemischt Key Preview zurück.

## GET /accounts

Liste aller gespeicherten Konten.

### Antwortfelder

| Feld | Bedeutung |
| --- | --- |
| `id` | Konto UUID |
| `name` | Menschlich gelesenes Konto |
| `exchange` | Wechseln Slug |
| `api_key_masked` | Maske für Key Preview |
| `testnet` | Ob das gespeicherte Konto Demo oder Testnet zielt |

## POST /accounts

Erstellt ein gespeichertes Konto.

### Anfragetext

| Feld | Erforderlich | Bedeutung |
| --- | --- | --- |
| `name` | Ja | Lokale Anzeige |
| `exchange` | Ja | Wechseln Slug |
| `api_key` | Ja | Ablenkung von Feuer |
| `secret_key` | Ja | Feuerwechsel |
| `passphrase` | Bedingte | erforderlich für OKX und Bitget |
| `testnet` | Optional | Speichern Sie diesen Account als Demo oder Testnet |

### Antwort

Rückkehr `{ "account": { ...public account fields... } }`.

## Notizen

- Verwenden Sie die zurückgegebenen `id` als `account_id` Privat lesen und handeln Anfragen.
- Dieses Endpunkt ist nur lokal und erfordert keine Authentifizierung selbst.
