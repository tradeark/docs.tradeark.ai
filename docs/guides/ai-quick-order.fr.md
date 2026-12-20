# Ordre rapide IA

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/guides/ai-quick-order/)

Ce module est la couche de confirmation entre le carton d'IA et une présentation réelle. sa valeur n'est pas de passer par jugement pour vous, mais de pré-employer les directions et les références de prix que l'IA a déjà conclues afin que vous ne devez pas tout revoir.

![AI quick order modal](../assets/ui/en/ai-quick-order-modal.png)

## D’où vient cette modalité

Lorsque vous recevez une carte de résultat [Analyse de base](ai-chart-analysis.md)et cliquer `Quick Long` ou `Quick Short` Au fond, cette mode s’ouvre.

- Si le BCE est bias, les modes de défaut `Long`.
- Si le module est défaut, les `Short`.
- Si vous ne parlez pas de la direction d'IA, vous pouvez toujours le changer manuellement au sommet du modal.

## Les valeurs qui sont remplies automatiquement

Ce module va tenter de remplir ces valeurs pour vous d'abord:

- Le moment `symbol` et échange.
- La direction de l’A.
- Le défaut actuel.
- Les prix de référence TP / SL dérivés du support et de la résistance.
- Les comptes actuellement sélectionnés; si aucun n’a été sélectionné auparavant, un compte disponible est choisi pour vous.

Dans la mise en œuvre actuelle, lorsque vous changez de `Short` Retour à `Long`Les valeurs TP / SL sont calculées en conséquence. il n'est pas seulement un changement de couleur sur le bouton.

## Quels sont les valeurs que vous devez toujours confirmer

La chose la plus facile à mal comprendre est : `Quantity` Il n’est pas rempli automatiquement.

Avant de vous soumettre, vous devez toujours confirmer au moins ces articles vous-même:

- Quelle quantité doit être utilisée ?
- Seuls les comptes que vous souhaitez sont toujours sélectionnés.
- Le leverage correspond-il aux permis du marché actuel et de la facture.
- Que les références TP / SL correspondent à votre propre limite de risque.

Si vous sélectionnez plusieurs comptes à la fois, le bouton de confirmation ne signifie pas « placement d’une seule commande ».

## Ce qui se passe après que vous confirmez

Après avoir cliqué sur le bouton de confirmation au bas, le système fonctionne dans ce ordre:

1. Il soumet une commande ouverte pour chaque compte sélectionné, un par un.
2. Pour les comptes où l'ouverture a réussi, il attend brièvement et envoie ensuite TP / SL dans un pas séparé.
3. Il réunit le succès et les résultats du échec dans la modalité actuelle.

Cela conduit à un fait important : `open order succeeded` et `TP / SL succeeded` Ce n’est pas la même action atomique.

Si un compte s’ouvre avec succès mais que la phase ultérieure de TP / SL échoue, le modal rapporte clairement un succès partiel au lieu d’attendre que tout le processus a été terminé.

## Ce que vous verrez pendant la présentation

Une fois que la soumission commence, un panneau de journal en temps réel s'étend sur le côté droit du modal. Il est utile d'identifier exactement où le processus est bloqué:

- Le compte qui envoie actuellement une commande ouverte.
- Le compte qui a déjà été ouvert avec succès.
- où le TP/SL a réussi ou échoué.
- Que le résultat final soit un succès total, un échec partiel ou une réussite totale.

Si tout réussit, l’UI se transforme automatiquement vers le [Positions Tab](positions-tab.md) Si un échec partiel est produit, le modal reste ouvert afin que vous puissiez continuer à lire le journal et ajuster l’entrée.

## Utilisation première recommandée

1. Restez seul un compte testnet sélectionné d'abord.
2. Entrez une petite quantité manuellement et confirmez que vous n'avez pas mal compris l'unité ou le côté.
3. Ne traitez pas les valeurs obligatoires fournies par l'IA. Vérifiez-les d'abord contre le graphique.
4. Après la réconciliation, il [Positions Tab](positions-tab.md) et [L’histoire de la tab](order-history-tab.md).

!!! warning "This is not no-confirmation trading"
    Le module d'ordre rapide de l'IA ne fait que remplir le formulaire plus rapidement. il n'élimine pas la nécessité de confirmer la quantité, la sélection du compte et les hypothèses de risque vous-même.

Suivant Continuez avec [Le bon panneau](order-panel.md) ou [Un clic sur le commerce automobile](auto-trade-launcher.md).
