# IA et automatisation

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/guides/ai-automation/)

TradeArk Il ne s’agit pas seulement d’une page de trading manuelle, il fournit également une surface d’exécution locale pour les flux de travail et les tâches automatisées.

![AI model management window](../assets/ui/en/ai-settings.png)

Si vous prévoyez de laisser un outil local externe soumettre des actions, lisez [Pare-feu de risque IA](ai-firewall.md) La fenêtre de modèle explique comment connecter les fournisseurs d'IA; la page firewall explique comment limiter ce que chaque client d'IA est autorisé à faire après que le modèle commence à faire des demandes.

## Deux modes d’utilisation

### 1. L’analyse avec confirmation humaine

Ce mode est adapté aux nouveaux utilisateurs :

- Il analyse le marché et génère des suggestions.
- Vous contrôlez le côté, la quantité, le leverage et TP / SL dans l'UI.
- Vous confirmez manuellement l’exécution.

### 2. Analyse de l'automatisation des boots

Ce mode est adapté aux utilisateurs qui ont déjà validé les comptes, la configuration du marché et les contrôles de risque:

- Définir un fournisseur d’IA en premier.
- Laissez l'UI ou les scripts locaux appeler le flux d'analyse.
- Utilisez les tâches de bot pour surveiller le marché sur un calendrier et exécuter la logique stratégique.

## Les deux premières choses à faire dans le

Si vous utilisez principalement l'IA à travers l'interface, commencez par ces deux étapes:

1. Cliquez sur le top `AI` Cliquez sur le bouton et entrez dans la fenêtre de gestion du modèle.
2. Test de connectivité modèle d'abord, puis décider si vous devez le faire le modèle par défaut.

Si vous voulez une introduction par champ dans cette fenêtre, allez directement à [Le centre de modèle](ai-model-center.md).

L’analyse et l’auto-traite ne sont significatives que après la connexion de modèle.

## Ce que la fenêtre de gestion du modèle AI peut faire

Dans la fenêtre affichée sur l’écran, les fonctions les plus courantes sont:

- Résumé des modèles actuellement configurés.
- Ajoutez un nouveau modèle.
- Définir le modèle défaut.
- Test de connectivité pour un modèle spécifique.
- Modifiez l'URL de base API, la clé API, le nom du modèle et les instructions système.
- Sauver les changements.

## Les éléments de configuration communs pour les bots automatisés

Sur la base de l'UI actuel, les tâches automatisées se tournent généralement autour de ces éléments:

- Échange et comptes
- Un ou plusieurs symboles
- Fréquence de déclenchement / trigger
- La taille du capital
- Le mode et la marge
- La stratégie TP / SL
- Temps de refroidissement, seuils de risque et limites de direction

Les Boots multi-symboliques peuvent généralement définir un rapport d'allocation individuel pour chaque symbole au lieu de forcer une division égale.

## Les points d'entrée à l'intérieur du chapitre

En plus de la haute `AI` Le bouton, la zone de diagramme contient également des entrées rapides liées à l'IA dans le coin droit bas.

- Démarrer rapidement l’analyse du symbole actuel.
- Plusieurs modèles sont disponibles sur le même marché pour la comparaison.
- L’automatisation d’entrée est directement sur le tableau.

Si vous voulez voir ce que chaque bouton, l'état de chargement et la carte résultat ressemble, allez directement à [Analyse de base](ai-chart-analysis.md).

Si vous avez déjà un résultat d'IA et que vous voulez voir ce qui apparaît après avoir cliqué sur la carte de résultat, quels valeurs sont remplis automatiquement, et ce qui se passe après confirmation, allez directement à [Modèle de commande rapide](ai-quick-order.md).

Si vous voulez le flux de travail complet pour la page du graphique `One-Click Auto Trade` Le bouton, va directement [Un clic sur le commerce automobile](auto-trade-launcher.md).

Pour l'utilisation quotidienne, les tâches automatiques sont principalement révisées et gérées du bas [Commerce de la voiture](auto-trade-tab.md).

Si vous êtes encore nouveau au produit, traitez l'IA comme une couche d'observation supplémentaire en premier lieu, pas comme quelque chose qui devrait tout décider pour vous.

## Les faits que vous devez confirmer avant l'automatisation

!!! warning "Do not skip this step"
    Avant de pouvoir utiliser l’automatisation, vous devez vérifier manuellement :

    1. Les permis de compte sont correctes.
    2. Le test est correct.
    3. Le symbole et le type de marché sont correctes.
    4. Les commandes manuelles peuvent réussir.
    5. TP / SL fonctionne vraiment dans votre environnement de change cible.

## Résultat de la commande de rollout

1. Modes de lecture uniquement : commencer par la lecture des données du marché.
2. Mode de suggestion AI: laissez AI suggérer, mais ne soumettez pas les commandes automatiques.
3. Automatisation à petite échelle sur testnet : exécution des Bots uniquement dans testnet.
4. Petit roulement en direct : commencer par la taille minimale du capital.
5. Le symbole d'échelle et le capital ne sont démontrés que après la stabilité.

## Automatisation Conseils

- En mode capital fixe, traiter `positionSize` comme la base de capital totale de la stratégie, pas comme une taille unique infiniement élargie.
- Tout panneau statistique n'est qu'une référence. réel remplissage et réalisé PnL devrait toujours être confirmé contre les réponses de change et l'histoire.
- Lorsque les marchés se déplacent violemment, prioriser les logs d'automatisation à l'encontre de l'historique des commandes.

## Les limites lors de la connexion des outils AI externes

Si vous connectez TradeArk à OpenClaw, Claude Code, Codex, ou tout autre flux de travail d'agent local, gardez à l'esprit ce seuil :

- Préférez stocker les créances à l’intérieur du locataire.
- Si possible, utilisez `account_id` Envoyez des clés sur chaque demande.
- Commencez par les permis de lecture sur le côté de l'IA et étendrez progressivement l'accès à l'écriture.

Pour le flux complet de la création de clients nommés, l'établissement du champ d'enregistrement, la définition des limites pré-trade et la compréhension des actions de surveillance, continuer avec [Pare-feu de risque IA](ai-firewall.md).

Seulement lorsque vous avez besoin d'intégration de l'IA scripté ou d'un flux de travail d'outils externes, vous devriez réviser [Appendice de l’API (Advanced)](../reference/api.md).
