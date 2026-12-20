# FAQ

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/reference/faq/)

## 1. La page ne s’ouvre pas.Quoi vérifier d’abord?

Vérifiez si le service local est en ligne d'abord :

```bash
curl -fsS http://127.0.0.1:38182/health
```

Si le contrôle de santé échoue, ne commencez pas par blâmer la page frontale.

## 2. Pourquoi puis-je ouvrir la page, mais le bilan ne fonctionne pas ?

Vous devez d’abord vérifier ces catégories :

- L'environnement de compte est erroné, par exemple une clé en direct a été configurée avec `testnet=true`.
- Les certificats de test et de test n’ont pas la même valeur.
- La clé API n’a pas assez de permissions.
- A nécessité `passphrase` n’était pas rempli.

## 3. Pourquoi est-ce que le Windows Un ZIP au lieu d’un installateur ?

Le premier actuel Windows Le portrait est le ZIP : `tradeark_windows_portable.zip`Ses avantages sont la simplicité, aucune dépendance administrative et le comportement direct extrait et exécutant, qui correspond bien à un navigateur local.

Si vous souhaitez mettre à jour les instructions, allez directement [Mise à jour et maintenance](../guides/update-maintenance.md).

## 4. Où le fait Windows Ouverture après le début ?

Par défaut, il ouvre :

```text
http://127.0.0.1:38182/
```

## 5. Pourquoi le testnet fonctionne, mais le trading en direct échoue ?

Parce que de nombreux échanges séparent les réseaux et les environnements vivants complètement: les hébergements, les permis, les clés et les systèmes d'actions sont tous différents.

## 6. Comment les autres personnes peuvent accéder à la page Linux Le serveur ?

Deux conditions doivent être vraies :

1. TradeArk Il écoute et courra normalement.
2. Le firewall ou le groupe de sécurité permet un port `38182`.

Puis, il est accessible avec :

```text
http://<server-ip>:38182/
```

## 7. GitHub Pages peut-il exécuter directement le site Web de l’ensemble du projet ?

Non. GitHub Pages ne peut héberger qu'un site de documentation statique. il ne peut pas exécuter le backend de ce projet et il ne peut pas remplacer l'exécuteur local.

## 8. Après avoir séparé le site docs et le site principal, où télécharger les liens en direct?

La division recommandée est :

- GitHub Page héberge la documentation.
- Installation de scripts, ZIPs, DMGs et Linux Les binaires restent sur le site principal de téléchargement [Le site / #install](https://tradeark.ai/#install) ou sur GitHub.
- Les docs ne font que référence à ces URL de téléchargement officiels.

## 9. Pourquoi mon TP / SL n'a pas fonctionné comme prévu?

Vérifiez d’abord :

- Que la position existe déjà.
- Vous êtes actuellement en testnet.
- Que l'environnement de change actuel soutient ce mode TP / SL.
- Le côté et le prix du déclencheur sont raisonnables.

Dans les flux de travail de testnet, les limites du côté échange sont généralement plus fiables que l'état du bouton d'UI.

## 10. Faut-il apprendre le trading manuel d’abord ou l’automatisation d’abord ?

Manuellement d'abord, puis automation. au minimum, compléter ce flux une fois terminé: lire les équilibres -> ouvrir une position -> Vérification des positions -> Mise en place de TP / SL -> Seulement après cela, vous devez laisser l'AI exécuter automatiquement.
