# Pare-feu IA

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/guides/ai-firewall/)

TradeArk Il y a un firewall de risque pour OpenClaw, Codex, Claude CodeSon but est simple: laissez l'IA utiliser la surface de trading locale sans donner à l'IA des crédits d'échange cru illimité.

## Démarrer dans le mode simple (developpement)

Les nouveaux utilisateurs commencent dans le mode simple. Utilisez la barre de mode à droite pour ouvrir l'éditeur complet. Votre navigateur se souvient de votre choix. Si votre version installée ouvre toujours l'éditeur original, passez à la section suivante.

1. Sélectionner **Démarrer la protection** et choisissez un compte de trading. essayez d'abord un compte démo. Pour une configuration existante, sélectionnez **Gérer la protection**.
2. Pour un minimum d’options **Sélectionner la protection**.
    - **Limites de trading** Il peut s’appliquer à la **Aide sélectionnée**, **Tous les comptes**Lorsque les deux sont sélectionnés, les commandes d'IA doivent répondre à ces deux sets de limites. l'accès à l'IA commence en lecture seule. Les comptes sélectionnés ensemble partagent les nouvelles autorisations et quotas d'AI. TradeArk.
    - **Suivi des risques** supporte plusieurs règles. Choisissez une condition, la durée et la réponse pour chaque. Règles défaut à des alertes seulement. Configurez un canal de notification pour les alertes externes.
3. Sélectionner **Prévisions** Pour réviser les comptes et les ajouts proposés. prévision ne envoie pas d'ordres. confirmer toute action et de vivre des comptes séparément avant de permettre la protection.

**Protection** affiche une carte par compte avec ses autorisations d'IA, les vérifications de commande et les règles de suivi. **Gérer la protection** Pour ajouter l'accès à l'IA, appliquer les règles ou ouvrir le éditeur complet. Changements aux permissions partagées d'IA affectent chaque compte lié. **Voir l’activité** Il ne montre que l'activité du compte et les approbations en attente.

Si vous avez accès à l’Aï, sélectionnez **Connectez à** Pour vérifier que l'assistant utilise le client, envoyez une requête de lecture sous cette identité et vérifiez le nom du client et l'heure dans le journal d'activité. TradeArk.

## Trouver les contrôles de firewall dans le studio

Sélectionner **Pare-feu IA** à la hauteur. utilisez la navigation gauche sur des écrans larges ou tournez-vous vers les panneaux sur des écrans plus petits. sélectionnez un client ou un moniteur pour voir sa politique dans le centre et l'activité à droite.

| Tab | Task |
| --- | --- |
| Vue d’ensemble | Vérifier les clients en activité, surveiller la santé, les demandes et les blocs sur 24 heures, les approbations en cours et l’activité récente |
| Protection | Gérer la protection par le compte de trading, démarrer ou réviser l'activité du compte |
| Accès IA | Sélectionner **+** Ajouter un client et limiter ses comptes et actions |
| Protection en temps réel | Configurez le gardien de compte pour suivre l'AI ou utiliser son propre mode. **+** Choisir un compte et une intermédiaire |
| Actions | Découvrez quelles actions une règle peut déclencher |
| Journal d’audit | Inspecter les demandes par client |
| Blocage et réponse | Révision des demandes bloquées et actions de suivi |

!!! warning "Check the active mode"
    Dans le développement, **Simple** et **Avancé** modifier le classement seulement.Le contrôle ci-dessous de la navigation définit le mode firewall.L'ensemble indique quand l'historique d'audit disponible limite les statistiques.

    Dans le développement, le mode avancé offre trois options. **Observation** Les matchs de la politique, **Forcez** des violations de la loi, et **Désactivé** interrompt les politiques d'IA et le suivi de l'account. Le switch conserve les freins existants et ne change pas le compte entre la démo et le live. Les moniteurs de compte configurés indépendamment réinitialisent leur propre mode lorsqu'ils sont activés. Vérifier l'état du monitor sous le switch.

    Modes de modification est enregistré automatiquement après toute confirmation demandée. sauvegarder les règles d'édition avant. Dans les versions plus anciennes, activez le firewall, sélectionnez **Le blocage (blocage)** et cliquer **Écran de firewall**Vérifiez d’abord un compte de démo.

## Développement de protection

!!! warning "Version and scope"
    Ces fonctionnalités nécessitent un client et un service mis à jour.Publication de ce guide ne met pas à jour votre installation.Enregistrer et récharger vos paramètres sur un compte démo d'abord.

- **Mode**Le moniteur hérite de la mode mondiale sauf si vous le surchauffez. Observez les enregistrements sans annuler les commandes, fermer les positions ou geler les comptes. Dans Exécution, les budgets de compte sont activés pour couvrir les commandes soumises par TradeArk par les clients API, l'IA, le trading de copies et les bots. Les commandes envoyées directement à un échange sont hors de ce port.
- **budgétaires**. Définir les limites notionnelles quotidiennes, le leverage et les limites duplifiées, réduire la mode uniquement ou une exigence de fraîcheur. Les limites quotidiennes utilisent UTC et estimés notionnelles à l'envoi. Rejets rejetés ou timidement dépassés peuvent consommer la capacité.
- **Les failles et les lacunes**Drawdown utilise le sommet enregistré de l'actif estimé, calculé à partir de USD, USDT et les équilibres USDC plus des dérivés non réalisés P&L. Les dépôts et les retraitements affectent cette estimation. Les données manquantes interrompent les conditions durables.
- **Approuves et portée**. Approuvez dans les cinq minutes. Le prochain moniteur passe de nouveau les conditions. Récupérer les clairs en attendant les approbations. Une position unique ferme nécessite un symbole et une page ambiguë. Un compte ferme peut affecter chaque position de change. Vérifier les échecs partiels et les délais à l'échange avant le retrait.
- **Protection nécessaire**Un prix de déclencheur ne définit pas la couverture TP/SL attachée. Une règle de protection obligatoire bloque les swaps d'ouverture lorsque l'interface de commande ne peut pas vérifier la protection requise.

## Ce que le firewall protège

Le firewall s'établit entre un client d'IA et échange des actions d'écriture telles que:

- Placer une commande
- Annuler une commande
- Annuler toutes les commandes
- Positions fermées
- Modifier le mode de marge ou de levage

Les données normales telles que les équilibres, les positions, l'histoire, les symboles et le marché peuvent rester sur la même machine locale qu'avant.

## Les deux couches

TradeArk Il faut utiliser deux couches au lieu d’une :

### 1. La politique pré-traite

Avant d’être transmis à l’échange, TradeArk Vous pouvez évaluer :

- qui a sauvé le compte AI est autorisé à toucher
- Quelles routes sont autorisées
- Quels sont les symboles ou types de marché
- Le plafond
- Max quantité ou max notion
- Les limites journalières

Si la demande est hors de portée, elle est bloquée localement avant que le change ne le voit.

### 2. Le post-trait de la couche

Une fois que l'exposition existe, une deuxième couche locale peut continuer à regarder les équilibres, les commandes ouvertes et les positions.

- Élever un alerte
- Annuler les commandes
- Exposition de flatten
- Le refroidissement du client
- Réserver le compte affecté

Cela signifie que le firewall ne concerne pas seulement le blocage des mauvaises demandes en avant, il peut également réagir lorsque un flux de travail précédemment accepté commence à détourner dans un territoire insécur.

## Un flux de configuration

Si vous voulez connecter un outil local d'IA externe, l'ordre de roulement le plus sûr est:

1. Créer un client d'IA dans l'UI Web local.
2. Il ne faut pas le connecter aux comptes sauvés que les flux de travail doivent utiliser.
3. Gardez le champ de route étroit d'abord.
4. Définissez les limites de levage, quantité, notion et fréquence avant d’autoriser l’écriture.
5. Gérer les instructions prêtes à faire ou client de l'UI.
6. Commencez par le comportement de lecture ou testnet d'abord.
7. Permet d'écrire des routes réelles seulement après la validation de la route complète.

## Ce que les opérateurs doivent vérifier

Avant de faire confiance à un flux de travail d'IA avec des écrivains en direct, confirmer:

- Le compte cible est le bon
- Le type de marché et le champ d'application sont correctes
- Les permis d'échange correspondent au flux de travail prévu
- Les commandes manuelles réussissent dans le même environnement
- Le comportement TP/SL a été vérifié dans cette configuration de change exacte
- Les actions de Watchdog sont comprises avant la première course en direct

## Les limites importantes

Le firewall améliore le contrôle, mais il ne remplace pas la décision de l'opérateur.

- Il ne fait pas de mauvaise stratégie une bonne.
- Il ne réglera pas un compte d'échange avec des permissions trop larges.
- Il ne supprime pas la nécessité de validation de testnet.
- Il ne faut pas le faire comme un permis de débarrasser des petits rouleaux.

## Guide pratique

- Préférez `account_id` et sauvegardent les comptes locaux au lieu d'envoyer des clés crus dans chaque demande.
- Utilisez un client d’IA par flux de travail, bot ou opérateur au lieu de partager un token sur tout.
- Router ou révoquer rapidement le client lorsque un flux de travail change la propriété ou l'objectif.
- Si un flux de travail ne nécessite que l’analyse, gardez-le seulement et n’exposez pas les routes d’écriture.

## Où continuer

- Pour le modèle de fournisseur, continuer avec [Le centre de modèle](ai-model-center.md).
- Pour les caractéristiques du chart, continuer avec [Analyse de base](ai-chart-analysis.md).
- Pour les détails d'intégration et le comportement de route, continuer avec [Appendice de l’API (Advanced)](../reference/api.md).
