# Installation

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/getting-started/installation/)

Ce chapitre explique comment installer TradeArk sur votre machine ou serveur local, et comment confirmer que le package, la méthode de démarrage et l'URL correspondent au comportement du produit actuel.

Si vous voulez choisir un endroit Windows ZIP macOS DMG ou installer le script d’abord, ouvrir la [Site officiel de téléchargement](https://tradeark.ai/#install).

## Avant de installer

- Prepare testnet or paper-trading credentials first. Do not start with a live account on day one.
- Si vous êtes sur WindowsLa solution la plus simple est le package ZIP portable.
- Si vous êtes sur Linux ou macOSLa solution la plus simple est le script d’installation en ligne.

## Méthodes d’installation de plateforme

=== "Windows"

    Le package actuellement recommandé est [tradeark_windows_portableZIP](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip).

    Les étapes :

    1. Télécharger et extraire [tradeark_windows_portableZIP](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip).
    2. Ouvrez la dossier extraite.
    3. Courir `Start TradeArk.cmd`.
    4. Le programme va tenter de commencer `TradeArk.exe` dans le fond et ouvrir ensuite l'UI de navigateur local.

    Accès par URL :

    ```text
    http://127.0.0.1:38182/
    ```

    Si vous préférez un script `%LOCALAPPDATA%`Utiliser :

    ```powershell
    Invoke-WebRequest -Uri https://tradeark.ai/install.ps1 -OutFile install.ps1
    powershell -ExecutionPolicy Bypass -File .\install.ps1 -Yes
    ```

    Le Windows Le pack portable fonctionne actuellement dans l’espace utilisateur, ne nécessite pas les privilèges d’administrateur et ne crée pas automatiquement une entrée de démarrage à niveau système.

=== "macOS"

    Les éléments de libération actuels sont généralement :

    ```text
    tradeark-macos-arm64.dmg
    tradeark-macos-amd64.dmg
    ```

    Choisir le match macOS Téléchargez de la [Site officiel de téléchargement](https://tradeark.ai/#install).

    Pour les utilisateurs de bureau, le flux recommandé est :

    1. Télécharger le `.dmg` Il correspond à votre architecture de CPU.
    2. Réservez l’app `/Applications`.
    3. Ouvrez l’UI du menu après le premier lancement.
    4. Utilisez des actions de menu telles que la réinitialisation du service ou l'installation du service lorsque cela est nécessaire.

    Si vous avez besoin d'une ligne de commande ou d'installation inattendue:

    ```bash
    curl -fsSL https://tradeark.ai/install.sh | bash -s -- --non-interactive --skip-credentials --install-service
    ```

=== "Linux"

    Le présent recommandé Linux Le système est un installer:

    Vous pouvez aussi commencer par la [Site officiel de téléchargement](https://tradeark.ai/#install) Utilisez le même entré.

    ```bash
    curl -fsSL https://tradeark.ai/install.sh | bash -s -- --non-interactive --skip-credentials --install-service
    ```

    Le constructeur tente de :

    1. Téléchargez le correcte pour l'architecture actuelle.
    2. Installation dans un système ou un fichier d’utilisateur.
    3. Configurer le service local.
    4. Démarrez automatiquement le service dans l’environnement utilisateur actuel.

    Après l’installation, l’URL d’accès local est toujours :

    ```text
    http://127.0.0.1:38182/
    ```

## La première chose à faire après l’installation

Ne pas commander immédiatement après l'installation. commencer par ces contrôles:

1. ouvert `http://127.0.0.1:38182/` Assurez-vous que la page est chargée.
2. Appel à `GET /health` Pour confirmer que le service est en ligne.
3. Utilisez uniquement les comptes de testnet pour vérifier une lecture d'équilibre et une position de lecture.
4. Puis continuer avec [Premier lancement](first-run.md) et [Ajouter des comptes](../guides/add-account.md).
