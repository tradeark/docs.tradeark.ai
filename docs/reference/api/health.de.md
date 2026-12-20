# GET /health

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/api/health/)

Überprüfen Sie die Verfügbarkeit der lokalen Dienstleistungen. `GET /api/health` Sie geben die gleiche Gesundheitsreaktion zurück.

## Anfrage

Keine Query-Parameter, keine Forderungsstelle und keine Authentifizierung.

## Beispiel

```bash
curl -fsS http://127.0.0.1:38182/health
```

## Antwort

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

## Antwortfelder

| Feld | Typ | Bedeutung |
| --- | --- | --- |
| `status` | String | `ok` Wenn der Täter auf |
| `service` | String | Aktuelle Anzeige: Heute berichtet `TradeArk` |
| `version` | String | Persönliche Displayversion |
| `base_version` | String | Basic Version |
| `build_timestamp_utc` | String oder Null | Build Timestamp eingebettet in die binäre |
| `embedded_ui` | Boolean | Ob die binäre Inhalte der lokalen UI-Vermögenswerte enthalten |
| `timestamp` | String | Aktuelle Reaktionszeit im ISO 8601 UTC |

## Notizen

- Verwenden Sie dieses Endpoint erst nach der Installation, Wiederverwendung oder Service-Rückgewinnung.
- `GET /` Öffnen Sie die Web-Interface. `GET /health` für automatische Überprüfungen.
