# Référence API

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/)

Commencez avec [GET /health](api/health.md)Puis lisez A [Le marché snapshot](api/market-ticker.md)Browse les points de fin par méthode ou chemin ci-dessous.

## MAPE DE FIN

<div class="api-directory" markdown="1">

### Service et santé

- [GET /health](api/health.md)

### Lire la suite APIs

- [GET /positions](api/positions.md)
- [GET /balances](api/balances.md)
- [GET /orders-history](api/orders-history.md)
- [GET /positions-history](api/positions-history.md)
- [GET /open-orders](api/open-orders.md)
- [GET /open-tpsl-orders](api/open-tpsl-orders.md)

### Commerce écrire APIs

- [POST /place-order](api/place-order.md)
- [POST /cancel-order](api/cancel-order.md)
- [POST /cancel-open-orders](api/cancel-open-orders.md)
- [POST /close-all](api/close-all.md)
- [POST /set-leverage](api/set-leverage.md)
- [POST /set-margin-mode](api/set-margin-mode.md)
- [POST /set-tpsl](api/set-tpsl.md)
- [POST /cancel-tpsl](api/cancel-tpsl.md)

### Compte et réglages locaux

- [GET/POST /accounts](api/accounts.md)
- [PUT/DELETE /accounts/:id](api/account-by-id.md)
- [POST /accounts/test](api/account-test.md)
- [GET /accounts/:id/test](api/account-by-id-test.md)
- [GET/POST /settings/ai](api/settings-ai.md)
- [GET/POST /settings/bots](api/settings-bots.md)

### Les données de marché et le

- [GET /market/symbols](api/market-symbols.md)
- [GET /market/ticker](api/market-ticker.md)
- [GET /market/tickers](api/market-tickers.md)
- [GET /market/klines](api/market-klines.md)
- [WS /ws/klines](api/ws-klines.md)
- [POST /ai/proxy](api/ai-proxy.md)

</div>

## Le studio et l’incendie

| Dans le studio | Endpoint |
| --- | --- |
| Trouvez un symbole | [GET /market/symbols](api/market-symbols.md) |
| Changer le calendrier | [Les bougies historiques](api/market-klines.md) · [Actualités Live](api/ws-klines.md) |
| Vérifier les comptes et les actifs | [Comptes](api/accounts.md) · [Soldes](api/balances.md) |
| Résumé des positions et commandes | [Positions](api/positions.md) · [Commandes régulières](api/open-orders.md) · [TP/SL](api/open-tpsl-orders.md) |

!!! note "Connecting an AI client"
    Vérifier le champ de compte et les autorisations [Pare-feu IA](../guides/ai-firewall.md) → **Accès IA**Les demandes API doivent identifier le compte cible indépendamment des boîtes d'inspection dans le panneau de commande.

## Adresse de base

Par défaut, le localisateur enregistre :

```text
http://127.0.0.1:38182
```

WebSocket Le marché streaming utilise le même hôte :

```text
ws://127.0.0.1:38182/ws/klines
```

## Modèle d’authentification

Les points de lecture privés et les points de scénario commerciaux supportent deux styles d'accréditation:

1. Préférable : Envoyer `account_id` Pour un compte qui est déjà enregistré dans l'UI.
2. Pour les crédits directs, utilisez un point de fin qui accepte une JSON Gardez les clés hors des URL pour éviter de les exposer dans l'historique du navigateur ou les logs proxy.

Les détails du contrat :

- `exchange` est toujours syntaxiquement requis par la forme de demande même lorsque `account_id` Il est présent.
- Après le compte, le compte sauvé `exchange` et `testnet` Les valeurs deviennent autoritaires.
- `passphrase` Il est nécessaire que OKX et Bitget.

## Les champs de demande

| Champ | Description |
| --- | --- |
| `exchange` | `okx`, `binance`, `bitget`, `gate`ou `bybit` |
| `asset_type` | `spot` ou `swap` |
| `symbol` | `BTCUSDT`, `BTC/USDT`Et des symboles similaires |
| `account_id` | UUID Retourné par `/accounts` Après avoir épargné un compte |
| `api_key` / `secret_key` | Échange de crédits |
| `passphrase` | Échange de mots pour OKX et Bitget |
| `testnet` | `true` pour la démonstration ou le testnet lorsqu'il est soutenu; omis ou `false` Pour le vivant |
| `quantity_unit` | `base` ou `exchange`Utilisé lorsque la taille de l'ordre diffère par échange |

## Réponse convention

Les familles de points finis différents utilisent des envelopes de réponse légèrement différentes:

- La plupart des points de lecture privés et les points de retour d'écriture `ApiResponse<T>`.
- `/health` Retour sur Raw JSON Sans `success` ou `data` et de la vapeur.
- `/accounts`, `/settings/*`et `/market/*` Route spécifique JSON Les formes.
- `/ai/proxy` Il passe directement par le code de statut et le corps.

Un succès typique :

```json
{
  "success": true,
  "data": { "...": "..." }
}
```

Un échec typique :

```json
{
  "success": false,
  "error": "human-readable error message"
}
```

## L’ordre d’intégration recommandé

!!! tip "Recommended local integration flow"
    1. Commencez avec [GET /health](api/health.md) Pour confirmer que le service local fonctionne.
    2. Utiliser des comptes sauvés [/ Les comptes](api/accounts.md) Quand vous pouvez.
    3. Accès à la lecture avec [GET /balances](api/balances.md), [GET /positions](api/positions.md)et [GET /orders-history](api/orders-history.md).
    4. Il faut donc continuer à écrire des points comme [POST /place-order](api/place-order.md) et [POST /set-tpsl](api/set-tpsl.md).
