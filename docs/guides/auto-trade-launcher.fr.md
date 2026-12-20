# Démarrer le trading automatique

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/guides/auto-trade-launcher/)

`One-Click Auto Trade` Il est le lanceur rapide à l'intérieur du menu AI au bas droit de la zone de graphique. il n'est pas « place un marché pour moi maintenant ». il est « créer et démarrer des tâches automatiques rapidement pour le symbole actuel, le calendrier actuel, et les comptes que vous avez sélectionnés ».

## Comment le dialogue de lancement ressemble

![One-click auto trade launch dialog](../assets/ui/en/auto-trade-launcher.png)

Ce dialogue met les paramètres de démarrage les plus fréquemment utilisés sur un écran:

- Compte sélection
- Total du capital
- Leur levure
- Mode de marge
- La règle de surveillance
- Analyse du temps
- Filtre et sélection multi-symbole
- Pourcentage de capital par symbole

La ligne au sommet, comme `BYBIT / NOTUSDT / 1h`Ceci signifie que le lanceur hérite de l'échange, du symbole et du calendrier que votre diagramme montre actuellement.

## Quel mode multi-symbole semble

![Multi-symbol auto trade setup](../assets/ui/en/auto-trade-launcher-multi-symbol.png)

Si vous voulez surveiller plus d'un marché, ce dialogue peut devenir un lanceur multi-symbole directement:

- Vous pouvez sélectionner jusqu'à 10 symboles à la fois.
- Chaque symbole peut avoir son propre rapport d’allocation.
- Le `Rebalance` Le bouton à droite supérieure peut redistribuer les symboles actuellement sélectionnés de manière égale.
- Interchange entre `Swap / Spot` Il ne change pas de filtre, il n'écrit pas silencieusement les allocations que vous avez déjà définies.

## Ce que ce pas fait vraiment

Lorsque vous cliquez sur le bouton de démarrage au bas, le système crée ou réutilisera les tâches Bot pour les comptes et symboles sélectionnés et les démarre automatiquement.

Cela signifie :

- Il ne s’agit pas d’analyser une seule fois et de se mettre à l’œil.
- Il ne fait pas qu’une seule commande et cesse.
- Si vous avez sélectionné des comptes à partir de plusieurs échanges, le système les divise en tâches spécifiques aux échanges.
- Si un symbole ne peut pas être correspondu sur l'échange cible, il est écarté au lieu de forcer la tâche fausse à être créée.
- Après un lancement réussi, l'UI ouvre le panneau de détails Bot d'abord afin que vous puissiez inspecter les logs et les paramètres immédiatement. [Commerce de la voiture](auto-trade-tab.md) Pour la gestion continue.

## Ces paramètres sont les plus importants

### Comptes

Sélectionnez uniquement les comptes testnet d'abord. Une fois que trop de comptes sont impliqués, la résolution des problèmes devient beaucoup plus difficile.

Si vous sélectionnez plusieurs comptes en même temps, le système ne les fusionne pas dans une tâche vague.

### Total du capital

Cela est plus proche de « le capital total disponible pour cette tâche automatique », pas un cap non limité par trading.

Si vous sélectionnez plusieurs symboles, ce capital total est divisé en fonction des taux d'allocation ci-dessous.

### Leur levure

Ceci est le leverage par défaut écrit dans la tâche automatique lorsqu'elle est créée. Cela ne signifie pas que chaque commande future peut dépasser les limites de l'échange ou du compte. Si le leverage demandé est hors de la gamme autorisée, le résultat final dépend toujours de la réponse d'échange.

### Mode de marge

- `Cross` Il est plus adapté aux tests précoce car il est plus facile à raconter et moins fragmenté.
- `Isolated` Il est préférable de se séparer par position.

### La règle de surveillance

- `Fixed interval analysis`- Vérifier sur une cadence de minute fixe.
- `Analyze again after flat`Attendre que la position précédente soit fermée avant le début du cycle suivant.

Si vous êtes toujours en train de valider le flux de travail, préférez `Fixed interval analysis` Le rythme est plus facile à prédire.

### Analyse du temps

Cela décide quel temps la tâche automatique continuera d'utiliser après le démarrage. Il devrait généralement correspondre au temps indiqué dans le graphique lorsque vous le lancez, sauf si vous avez une raison claire de les séparer.

### Sélection des symboles et allocation

Vous pouvez choisir un symbole ou plusieurs.Si vous choisissez plusieurs, n'oubliez pas de vérifier le pourcentage divisé pour chaque symbole.

Si c'est votre premier essai, gardez un seul symbole sélectionné au lieu de remplir tous les 10 slots immédiatement.

## Où vérifier après le lancement

![Auto-trade task list](../assets/ui/en/auto-trade-panel.png)

Après un lancement réussi, le panel de détails Bot apparaît généralement d'abord. c'est votre premier endroit pour examiner les journaux initiaux, les paramètres et le temps d'analyse suivant.

Retour à la basse [Commerce de la voiture](auto-trade-tab.md) Vérifiez trois choses :

- Que la tâche soit vraiment créée.
- Si l’état actuel est `running`, `analyzing`ou `stopped`.
- Que le profit, la vitesse et le temps d'analyse suivants changent normalement.

Si vous avez besoin de régler les paramètres plus détaillés plus tard, entrez les paramètres détaillés pour la tâche correspondante des boutons d'action sur le côté droit de la liste de tâches.

## Utilisation première recommandée

1. Choisissez un seul compte testnet.
2. Choisissez un seul symbole.
3. Utilisez un capital minimal et une levure relativement faible.
4. Laissez-le courir un moment et observer l'état de tâche plus l'histoire.
5. Ce n’est qu’après cela que vous devez progressivement augmenter le nombre de symboles et la taille du capital.

!!! warning "Do not treat it as one-click managed trading"
    La valeur de ce bouton est qu'il accélère la démarrage des tâches. Il ne supprime pas la nécessité de confirmer les permissions du compte, le type de marché, le leverage, TP / SL ou les différences spécifiques à l'échange.

Suivant Continuez avec [Commerce de la voiture](auto-trade-tab.md) ou [A et Automation](ai-automation.md).
