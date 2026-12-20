# /accounts

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/api/accounts/)

Ce chemin gère la liste de compte et la création d'un compte. Les comptes sauvegardés permettent d'utiliser les demandes ultérieures `account_id` Au lieu de la croissance des échanges.

## Modèle de stockage

Les comptes sont stockés localement dans un fichier crypté AES-256-GCM. L'API ne remet que les prévisions clés masquées.

## GET /accounts

Liste des comptes sauvés.

### Champs de réponse

| Champ | Description |
| --- | --- |
| `id` | Compte UUID |
| `name` | Label de compte humain |
| `exchange` | Échange de Slogan |
| `api_key_masked` | Le masque prévisible |
| `testnet` | Que le compte sauvé vise à la démo ou testnet |

## POST /accounts

Créer un compte sauvé.

### Corps de requête

| Champ | Obligatoire | Description |
| --- | --- | --- |
| `name` | Oui | Nom de l'affichage |
| `exchange` | Oui | Échange de Slogan |
| `api_key` | Oui | Changer la clé |
| `secret_key` | Oui | Échange de secrets |
| `passphrase` | Conditionnelles | Il est nécessaire pour OKX et Bitget |
| `testnet` | Facultatif | Réserver ce compte comme demo ou testnet |

### Réponse

Retour `{ "account": { ...public account fields... } }`.

## Notes

- Utilisez le retour `id` comme `account_id` Les demandes de lecture et de trading privées.
- Ce point de fin est local et ne nécessite pas d’authentification échange elle-même.
