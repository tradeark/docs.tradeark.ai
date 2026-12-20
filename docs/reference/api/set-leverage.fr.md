# POST /set-leverage

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/set-leverage/)

Définir le symbole pour un swap.

## Corps de requête

| Champ | Obligatoire | Description |
| --- | --- | --- |
| `exchange` | Oui | Échange de Slogan |
| `symbol` | Oui | Symbole de Swap |
| `leverage` | Oui | Le leverage cible |
| `margin_mode` | Facultatif | Require par OKX dans la pratique ; `cross` ou `isolated` |
| `api_key` / `secret_key` | Oui | Crédit direct |
| `passphrase` | Conditionnelles | Il est nécessaire pour OKX et Bitget |
| `testnet` | Facultatif | Test ou drapeau |

## Réponse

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

## Notes

- Les demandes au-dessus du seuil de sécurité local sont rejetées avant d’atteindre l’échange.
- Le cap de sécurité local est `100`contrôlé par `TRADEARK_MAX_LOCAL_LEVERAGE`.
- Utiliser la porte `leverage=0` Pour représenter la mode croisée.
