# Ajouter des comptes

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/guides/add-account/)

Cette page se concentre sur une seule chose: comment connecter un compte à travers l’UI et confirmer qu’il peut lire les équilibres, lire les positions et passer un test de connexion.

![Account center](../assets/ui/en/account-modal.png)

## Où entrer dans ce flux

1. Ouverture de la zone locale.
2. Cliquez sur `Accounts` Le bouton dans la zone de haut droit.
3. Dans la fenêtre de gestion, cliquez `Add Account`.

Si vous voulez une explication de champs par champ des boutons et de la forme dans cette fenêtre, lisez [Centre de compte](account-center.md) Tout d’abord

Si c'est votre premier essai, ajouter un seul compte testnet suffit.

## Échanges et différences de champ

| Plateforme | Require `passphrase` | Notes |
| --- | --- | --- |
| OKX | Oui | Il est préférable de valider la connectivité dans le trading simulé d'abord |
| Binance | Non | Spot testnet et futures testnet sont des systèmes séparés |
| Bybit | Non | Demo / testnet est soutenu |
| Bitget | Oui | Les comptes sont les meilleurs pour le moment |
| Gate.io | Non | Les équilibres de spot et de swap peuvent se comporter comme si ils partagent une piscine |

## Les conseils avant la création d'API

- Ne pas autoriser la démission.
- Il ne donne que les permis de trading minimum nécessaires.
- Préférez les environnements de testnet ou de démo pour la première connexion.
- Si un échange utilise des certificats de test différents pour le spot et l'échangement, ne les mélange pas.

## Ajouter un compte à l’UI

Le flux recommandé :

1. Entrez dans le local.
2. Cliquez `Accounts` au sommet.
3. Cliquez `Add Account` dans le module.
4. Choisissez le échange.
5. Fill dans `API Key` et `Secret Key`.
6. Pour `OKX` ou `Bitget`Et aussi remplir `Passphrase`.
7. Choisissez si votre compte est en direct ou testnet.
8. Après avoir épargné, effectuez d'abord un test de connexion.

## Que vérifier immédiatement après l'ajout

Ne pas commander immédiatement après l'épargne. vérifier ces trois choses d'abord:

1. Que l'étiquette de compte montre correctement en direct ou testnet.
2. La page de bilan peut lire les données.
3. Que des positions, l'historique de commande ou l'historique de position peuvent retourner les données.

Si les trois sont normales, procédez à la négociation manuelle.

## Test de toutes les comptes

La fenêtre de compte fournit un `Test All` Une action qui est utile dans ces situations :

- Vous avez juste importé des comptes de plusieurs échanges.
- Vous n’êtes pas sûr de qui sont vivants et qui sont testnet.
- Vous avez mis à jour un API et vous voulez réexaminer tout ensemble.

Avant d’effectuer un test de batch, assurez-vous que les permissions API de ces comptes sont correctes.

## Comment réfléchir sur Testnet versus Live

Dans le cadre des conventions actuelles :

- Les comptes marqués comme `testnet` Il faut d’abord le faire pour la validation et la pratique.
- Les comptes marqués comme `live` Il ne faut pas l’utiliser qu’après avoir confirmé le flux de travail.

!!! warning "Do not assume one credential set covers every environment"
    Certains échangent des réseaux de test divisés, des réseaux de test swap et l'accès à API en direct dans des systèmes d'accréditation séparés. Chaque fois qu'un API de lecture rapporte un erreur de permission, vérifiez si l'environnement et la clé correspondent réellement avant d'assumer que le produit est erroné.

## Checklist après avoir ajouté un compte

Après avoir ajouté un compte, compléter au moins ces trois contrôles:

1. Lire les équilibres.
2. Lire les positions.
3. Lire l’histoire de la commande ou l’histoire de la position.

Une fois que les trois réussissent, il continue de [Le trading manuel](manual-trading.md).

Si vous avez besoin d'un accès scripté à des comptes sauvés, allez [Appendice de l’API (Advanced)](../reference/api.md).
