# Premier lancement

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/getting-started/first-run/)

L'objectif de ce chapitre n'est pas de placer une commande immédiatement. il est de confirmer que le service local, la page, l'API, les comptes et la connectivité testnet fonctionnent tout d'abord.

## 1. Vérifier la santé

=== "PowerShell"

    ```powershell
    Invoke-WebRequest http://127.0.0.1:38182/health -UseBasicParsing
    ```

=== "Bash"

    ```bash
    curl -fsS http://127.0.0.1:38182/health
    ```

Le résultat attendu est JSON Cela inclut `status: ok`.

## 2. Ouverture de la UI

Ouvrez cette URL dans un navigateur :

```text
http://127.0.0.1:38182/
```

Dans le cadre du projet, la voie `/` C’est le point d’entrée principal du trading local. `/health` Il est utilisé pour les contrôles de disponibilité.

## 3. Vérifiez le mode de fonctionnement que vous utilisez

Les deux modes communs sont :

- Windows Le package portable : commencé avec `Start TradeArk.cmd`.
- Installation basée sur l’installateur : géré par les commandes de service locales.

## 4. Faites une première vérification

Avant de faire un trading, vérifiez trois catégories de données en lecture :

1. Les équilibres peuvent être lues.
2. Les positions peuvent être lues.
3. L’historique de commande ou l’historique de position peut être retournée.

La raison est simple: si les permissions de compte, les paramètres testnet, le type d'échange ou la formatisation du symbole sont erronées, lire APIs exposent généralement le problème plus tôt que la commande.

## 5. Réseau pour accès à distance

Si vous souhaitez accéder à l’UI depuis un autre appareil :

- Activé Linuxpermet le port `38182`.
- Sur les serveurs cloud, vérifiez le groupe de sécurité et le firewall du système.
- Activé Windows Desktop, l'accès au navigateur local est toujours le choix par défaut et plus simple.

Exemple d’URL de distance :

```text
http://<server-ip>:38182/
```

## 6. Commande commune

Dans les paramètres basés sur l'installateur, les commandes communes sont généralement:

```bash
tradeark service status
tradeark service restart
tradeark service uninstall
```

Si le commandement n’est pas en voie, Linux et macOS Les utilisateurs peuvent avoir besoin de appeler l’exécutable directement du catalogue d’installation dans leur environnement d’utilisateur.

## 7. La première séquence recommandée

!!! tip "Safe order of operations"
    1. Confirmez que `/health` Les travaux.
    2. Ouverture de l’UI.
    3. Ajouter un compte testnet d’abord.
    4. Vérifiez d’abord les APIs.
    5. Il faut donc mettre un minimum d’essai.
    6. Seulement changer de trading en direct après cela.

Suivant Continuez avec [Ajouter des comptes](../guides/add-account.md).
