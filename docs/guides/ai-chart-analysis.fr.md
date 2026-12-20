# Analyse IA

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/guides/ai-chart-analysis/)

Ce groupe de boutons est le point d'entrée d'analyse le plus rapide à l'intérieur du chapitre. Il est conçu pour le flux de travail "voir le symbole actuel d'abord, puis demander immédiatement un modèle pour une jugement technique", au lieu de détourner par le dialogue des paramètres supérieurs.

## Comment l’entrée semble

![Bottom-right AI menu](../assets/ui/en/ai-fab-panel.png)

Ce groupe d'entrée a trois couches d'utilisation:

- Cliquez sur une carte de modèle unique pour analyser le symbole actuel avec un seul modèle.
- Cliquez `Analyze with All Models` Comparer plusieurs modèles sur le même marché.
- Cliquez `One-Click Auto Trade` Pour entrer dans le lanceur automatique.

!!! tip "Two trigger styles"
    Le petit bas droit `AI` Le bouton peut déclencher l'analyse par défaut directement. en le déplaçant, il élargit le menu complet, ce qui est mieux lorsque vous voulez choisir un modèle explicitement ou une automatisation ouverte.

## Ce qui se passe après l’analyse

![AI analysis in progress](../assets/ui/en/ai-analysis-loading-glm-5-1.png)

Après l'analyse, la zone de diagramme entre dans un état d'attente.

- Le bouton AI bas à droite se transforme en état de charge.
- Un style de scan sur la carte.
- Le symbole et le temps actuels restent inchangés, et le résultat est ajouté à la carte actuelle lorsqu'il revient.

Ce pas peut prendre quelques secondes ou bien plus longtemps, en fonction du fournisseur de modèle, des conditions réseau et la longueur actuelle de la couverture. ne continuez pas à cliquer sur plusieurs modèles pendant le chargement, ou il devient difficile de dire quelle demande a produit le résultat final.

## Comment lire la carte de résultat

![AI analysis result card](../assets/ui/en/ai-analysis-result-card.png)

Après l'analyse, une carte de résultat apparaît sur le côté gauche du graphique.

- `Primary model`Quel modèle a été utilisé pour la production finale.
- `Bullish / Bearish / Neutral`La direction de la jugement.
- `Strength`Une référence numérique sur la force de cette vision.
- `Pattern`Un label structurel comme la continuation, le pullback ou la consolidation.
- `Summary`Une conclusion comprimée et lisible sur la base du contexte multi-timeframe et indicateur.
- `Support / Resistance`Les principales zones de prix valent la peine d'être observées.

## Ce que signifie le bouton de base sur la carte

Le `Quick Long` ou `Quick Short` Le bouton au fond de la carte résultat ne dépassera pas la confirmation et envoie une commande immédiatement.

Il ouvre le [Modèle de commande rapide](ai-quick-order.md) et pré-compli :

- La direction proposée par l’A
- Le défaut actuel
- Les valeurs de référence TP / SL tirées du soutien et de la résistance
- Les comptes actuellement sélectionnés, ou un compte par défaut si aucun n'a été sélectionné avant

Mais un détail important reste : `Quantity` Il n'est pas rempli automatiquement. vous devez toujours le réviser et l'entrer vous-même.

En d’autres termes, cette étape est plus proche de « utiliser le produit AI pour remplir le formulaire plus rapidement ».

## Un ordre d’utilisation plus sûr

1. Confirmez que le type de marché, le symbole et le calendrier sont correct.
2. Exécutez un modèle que vous avez confiance d'abord, et voir si la direction et le résumé font sens.
3. Il faut décider si vous cliquez `Analyze with All Models` Pour le cross-check.
4. Seulement si le résultat correspond largement à votre propre lecture de graphique, vous devez aller au flux d'ordre rapide ou automatique.

## Quand vous ne devriez pas le suivre

- Vous n’avez pas confirmé si le compte actuel est un compte testnet.
- Vous n’avez pas encore réussi à effectuer une commande manuelle normale.
- Vous ne regardez que la conclusion de l'IA et n'avez pas examiné la structure du graphique et les tables d'histoire inférieure.

Suivant, va à [Modèle de commande rapide](ai-quick-order.md), [Un clic sur le commerce automobile](auto-trade-launcher.md)ou [Le trading manuel](manual-trading.md).
