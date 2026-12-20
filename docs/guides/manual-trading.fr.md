# Trading manuel

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/guides/manual-trading/)

Le local TradeArk Il est bien adapté à deux choses :

1. Afficher les graphiques, les comptes, les positions, les commandes et les records historiques à partir d’une seule interface.
2. Remplir la commande manuelle, la configuration TP / SL et les actions de nettoyage de l'ensemble sur la même page.

Si vous ne connaissez pas encore le layout de la page, lisez [Le Vue](ui-tour.md) Tout d’abord

## Les domaines les plus importants à comprendre

- Charte et zone de marché: utilisé pour le symbole actuel, le temps et le contexte des prix. [Les outils et les horaires](chart-workspace.md).
- Compte et zone d'actif: utilisé pour les comptes connectés, les balances et le statut. [Les actifs Tab](assets-tab.md) et [Centre de compte](account-center.md).
- Positions et commandes : utilisé pour les positions actuelles, les commandes ouvertes, TP / SL et l'histoire. [Positions Tab](positions-tab.md), [Ouverture Tab](open-orders-tab.md), [L’histoire de la tab](order-history-tab.md)et [L’histoire Tab](position-history-tab.md).
- Zone d'entrée de commande: utilisé pour les commandes manuelles, le leverage, la mode de marge et les commandes de déclencheur. [Le bon panneau](order-panel.md).

## Les fonctions de base du bon ordre

La zone d'ordre à droite est le champ de bataille principal pour les transactions manuelles.

- Choisissez un ou plusieurs comptes.
- Choisir `Open` / `Close`.
- Choisir `Long` / `Short`.
- Choisir `Market` / `Limit` / `Trigger`.
- Entrez la quantité.
- Modifier le mode de levage et de marge.
- Possibilité `TP / SL`.
- Après l'exécution, confirmer le résultat par les panneaux bas.

## Contrôle minimum avant la commande manuelle

!!! tip "Check first, then click"
    1. Le compte actuel est-il un compte testnet ?
    2. Le marché actuel `spot` ou `swap`?
    3. Le symbole est vraiment celui que vous voulez, comme `BTCUSDT`?
    4. La quantité entrées dans les pièces de monnaie, plutôt que ce que vous supposez erronément est des contrats ou USDT Notionnel ?
    5. Est-ce que le leverage, la partie et l’action ouverte/cerrée sont correctes?

## Type de commande

| Type | Utilisation typique | Notes |
| --- | --- | --- |
| Ordre du marché | Exécution immédiate | La façon la plus simple de vérifier que le chemin finit |
| Limitation de commande | Rendez-vous à un prix cible | Il faut A `price` |
| Ordre de trigger | Après avoir atteint le prix de la déclencheur | Principaux pour les flux de travail et les besoins `trigger_price` Plus `trigger_direction` |

L'UI actuel a un soutien plus complet pour les commandes de déclenche sur les marchés de change perpétuels. Dans les flux de travail, préférez le marché ou les commandes limitées et faites confiance à l'état réel des échanges par rapport aux hypothèses.

## Le flux de trading swap

1. Choisir l’échange et `swap`.
2. Choisissez le symbole et le timbre.
3. Choisir `buy` ou `sell`.
4. Choisir `open` ou `close`.
5. Dans l’UI actuel, le sens de la quantité d’entrée par défaut est la quantité d’actif.
6. Mettre en place le mode de levage et de marge si nécessaire.
7. Choisissez le marché, la limite ou l'ordre de déclencheur.
8. Configurez le TP / SL après que la commande est ouverte si nécessaire.

## Où vérifier après l'exécution

Après avoir placé une commande, ne vérifiez pas seulement si le bouton a été affiché pour réussir.

- `Positions`Confirmation de la situation réelle.
- `Open Orders`Confirmation de la limite ou du déclenchement d'une commande en cours.
- `Order History`Confirmation de l’envoi et de la remplissage de l’ordre.
- `Position History`Confirmation de la manière dont la position a été finalement fermée.
- `Assets`Confirmation de la modification des équilibres.

## Le flux de trading spot

1. Choisir l’échange et `spot`.
2. Choisissez le symbole.
3. Entrez la quantité ou vendez.
4. Utilisez un marché ou une commande limitée pour terminer le commerce.
5. Utilisez des actions de clôture ou d'annulation individuelles si nécessaire.

## TP / SL propositions d'utilisation

TradeArk Il est important de prendre des gains et d’arrêter les pertes pour les positions.Le conseil principal est:

- Je vous le dis, la position existe vraiment d’abord.
- Puis, définissez le TP / SL selon la direction longue ou courte.
- Chaque fois que les rapports de change limitent, la taille de position insuffisante ou les capacités de testnet différents, vous pouvez faire confiance au résultat de l'API sur les hypothèses.

Dans l'UI, le flux de travail le plus facile est d'ouvrir la position d'abord, puis utiliser `TP/SL` Le bouton dans la table des positions pour ajouter une protection.

## Annulation et nettoyage à un clic

Les actions de nettoyage les plus courantes dans le trading manuel sont généralement:

- Annuler les commandes ouvertes.
- Annuler la TP/SL
- Un clic ferme la position de swap actuelle ou un clic vend les positions actuelles.

Le `Batch Tools` La section au fond du panel droit peut vous aider à nettoyer rapidement le risque sur plusieurs comptes, mais toujours vérifier les comptes actuellement sélectionnés avant de l'exécuter.

Avant toute action de lot, confirmer le compte actuel et l'imprimer un autre temps pour éviter d'exécuter sur le compte erroné.

## Première pratique manuelle

Utilisez le testnet pour compléter une séquence minimale d'abord :

1. Lire les équilibres.
2. Un minimum de marché.
3. Confirmez que la position apparaît.
4. Définir un TP / SL pair.
5. Puis, effectuez une action de fermeture ou de nettoyage.

Après avoir terminé cette séquence, il [A et Automation](ai-automation.md).

Si vous voulez automatiser ces actions, allez à [Appendice de l’API (Advanced)](../reference/api.md).
