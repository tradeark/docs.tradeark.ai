# TradeArk-Benutzerhandbuch

Öffnen Sie Studio, verbinden Sie ein Börsenkonto und rufen Sie Marktdaten über die lokale API ab.

<div class="doc-start" markdown="1">

- [**Erster Start**](getting-started/first-run.md) Das Bedienfeld öffnen und die Verbindung prüfen.
- [**Oberfläche**](guides/ui-tour.md) Märkte, Charts und Ordermaske finden.
- [**KI-Firewall**](guides/ai-firewall.md) Berechtigungen festlegen und blockierte Anfragen prüfen.
- [**API-Referenz**](reference/api.md) HTTP- und WebSocket-Schnittstellen durchsuchen.

</div>

## Von Studio zur API

| Studio | API |
| --- | --- |
| Dienststatus | [GET /health](reference/api/health.md) |
| Märkte und Symbole | [GET /market/symbols](reference/api/market-symbols.md) |
| Chart und Zeitrahmen | [GET /market/klines](reference/api/market-klines.md) |
| Kontoverwaltung | [GET /accounts](reference/api/accounts.md) |
| Positionen | [GET /positions](reference/api/positions.md) |
| Offene Orders | [GET /open-orders](reference/api/open-orders.md) |

Probieren Sie die Funktionen zuerst mit einem Demokonto aus.

[Installation](getting-started/installation.md) · [Konten hinzufügen](guides/add-account.md) · [Manueller Handel](guides/manual-trading.md) · [KI und Automatisierung](guides/ai-automation.md) · [Updates und Wartung](guides/update-maintenance.md)
