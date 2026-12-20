# Panneau d’ordres

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/guides/order-panel/)

Le bon panneau d'ordre est l'espace dans l'ensemble de l'UI où vous devez fonctionner avec la plus grande attention. Il est responsable de la livraison réelle des commandes, et il détient également les outils de nettoyage de la bande.

![Right order panel](../assets/ui/en/order-panel.png)

## Ce que ce panneau contient

- Un compte sélectionné avec un support multi-account.
- `Open / Close` Échange de
- `Long / Short` Mise en place ou vente dans le mode spot.
- `Market / Limit / Trigger` Type de commande.
- Prix, prix de déclencheur, quantité, leverage et champs de mode marge.
- A `TP / SL` Tougie !
- Le bouton de commande.
- Un bouton de renouvellement.
- Tools de bas, tels que fermer un clic et annuler un clic pour les commandes ouvertes.

## L’ordre d’utilisation recommandé

1. Tout d’abord, confirmer que le type de marché et le symbole sont correctes.
2. Choisissez un compte testnet ici.
3. Choisissez si vous êtes `opening` ou `closing`.
4. Choisissez la direction.
5. Choisissez le type de commande.
6. Entrez la quantité, et seulement puis définissez le mode de levage et de marge si nécessaire.
7. Possibilité `TP / SL` Lorsque la protection est nécessaire.
8. Après la soumission, vérifiez immédiatement le résultat des positions de base, les commandes et les tables d'histoire.

## Les erreurs les plus simples dans ce domaine

- Oublier de vérifier les chips actuellement sélectionnés.
- Reversée `Open` et `Close`.
- Reversée `Long` et `Short`.
- Essayer d'utiliser un type de commande qui ne correspond pas au type de marché actuel.
- Ne pas comprendre que la quantité est actuellement introduite dans les unités d'actif de base.

## Quand utiliser les outils de batch

- Lorsque le nettoyage des risques sur plusieurs comptes à la fois.
- Vous devez fermer rapidement toutes les positions.
- Lorsque vous devez annuler toutes les commandes ouvertes en un seul passe.

!!! warning "Batch tools usually have a wider blast radius"
    Toujours vérifier les comptes actuellement sélectionnés avant de l'exécuter. Les erreurs ici ont généralement un impact plus grand que les erreurs sur une seule commande.

Suivant Continuez avec [Positions Tab](positions-tab.md), [Ouverture Tab](open-orders-tab.md)et [Le trading manuel](manual-trading.md).
