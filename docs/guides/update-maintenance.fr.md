# Mises à jour et maintenance

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/guides/update-maintenance/)

Ce chapitre est destiné aux utilisateurs qui ont déjà TradeArk Il s’adresse à trois questions pratiques :

1. Comment confirmer que le service est encore en vie
2. Comment le réinitialiser ou le récupérer
3. Comment mettre à jour une nouvelle version

Si vous avez besoin de retrouver l’entrée publique actuelle, ouvrir le [Site officiel de téléchargement](https://tradeark.ai/#install).

## Ce que vous devez vérifier d'abord dans la maintenance quotidienne

Le point de fin est toujours le premier contrôle :

```bash
curl -fsS http://127.0.0.1:38182/health
```

Si ce contrôle échoue, ne commencez pas avec les boutons de page. Confirmez le processus, le service et le port d'abord.

## Actions de maintenance communes

### Vérifier le statut

```bash
tradeark service status
```

### Rétablir le service

```bash
tradeark service restart
```

### Déconnecter le service

```bash
tradeark service uninstall
```

Si vous n’utilisez pas le mode de service et que vous optez directement dans l’avant-garde, la maintenance signifie généralement :

1. Arrêter le vieux processus
2. Démarrer le programme à nouveau
3. Vérifier `/health` Une fois de plus

## Windows Métode d’actualisation

Le premier actuel Windows L’artisanat est [tradeark_windows_portableZIP](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip).

Le PowerShell L’aide au projet actuel :

1. Téléchargez le ZIP
2. Enlever dans le directeur cible
3. Réaliser les fichiers existants avec `-Force`

Le plus sûr Windows La méthode d’actualisation est l’une de ces choses :

### Méthode 1: Téléchargez le dernier ZIP et réécrissez le vieux catalogue

Les étapes :

1. Arrêtez le cours actuel `TradeArk.exe`
2. Télécharger le nouveau [tradeark_windows_portableZIP](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip)
3. Écrivez-le et rédiger le vieux
4. Courir `Start TradeArk.cmd` Encore une fois

### Méthode 2 : Remplissez le script d’installation

```powershell
Invoke-WebRequest -Uri https://tradeark.ai/install.ps1 -OutFile install.ps1
powershell -ExecutionPolicy Bypass -File .\install.ps1 -Yes
```

Si vous voulez seulement arrêter le processus portable, vous pouvez :

```text
Stop TradeArk.cmd
```

## Linux / macOS Métode d’actualisation

Le script d'installation re-cade ou remplace le binaire cible, donc le flux d'actualisation le plus direct est généralement pour exécuter le script d'installation. [Site officiel de téléchargement](https://tradeark.ai/#install):

```bash
curl -fsSL https://tradeark.ai/install.sh | bash -s -- --non-interactive --skip-credentials --install-service
```

Après cela, confirmer :

```bash
tradeark service status
curl -fsS http://127.0.0.1:38182/health
```

## Que vérifier après chaque mise à jour

Après chaque mise à jour, faites au moins ces 5 vérifications :

1. ou `/health` encore fonctionne
2. Si l’UI s’ouvre
3. Si la liste de compte est toujours présente
4. Les équilibres et les positions peuvent être lues
5. Si le testnet peut remplir une commande minimale et une action de nettoyage

## Stratégies de maintenance communes

### Utilisateurs normaux

- Windows: surécrire avec le dernier ZIP
- Linux / macOSRéécouter le script d’installation
- Après une mise à jour, prioriser la validation en lecture seulement
