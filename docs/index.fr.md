# Guide utilisateur TradeArk

Découvrez Studio, connectez votre compte et consultez les données du marché via l’API locale.

<div class="doc-start" markdown="1">

- [**Premier lancement**](getting-started/first-run.md) Ouvrir le panneau et vérifier la connexion.
- [**Interface**](guides/ui-tour.md) Repérer les marchés, les graphiques et les ordres.
- [**Pare-feu IA**](guides/ai-firewall.md) Définir les autorisations et vérifier les requêtes bloquées.
- [**Référence API**](reference/api.md) Consulter les interfaces HTTP et WebSocket.

</div>

## De Studio à l’API

| Studio | API |
| --- | --- |
| État du service | [GET /health](reference/api/health.md) |
| Marchés et symboles | [GET /market/symbols](reference/api/market-symbols.md) |
| Graphique et périodes | [GET /market/klines](reference/api/market-klines.md) |
| Gestion des comptes | [GET /accounts](reference/api/accounts.md) |
| Positions | [GET /positions](reference/api/positions.md) |
| Ordres ouverts | [GET /open-orders](reference/api/open-orders.md) |

Commencez par tester les fonctions sur un compte démo.

[Installation](getting-started/installation.md) · [Ajouter des comptes](guides/add-account.md) · [Trading manuel](guides/manual-trading.md) · [IA et automatisation](guides/ai-automation.md) · [Mises à jour et maintenance](guides/update-maintenance.md)
