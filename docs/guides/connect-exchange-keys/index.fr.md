# Connecter les clés API

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/guides/connect-exchange-keys/)

Ce guide se concentre sur une seule chose: comment créer des clés API en toute sécurité et comment connecter ces clés à TradeArk.

Si vous voulez l'explication de champ par champ du formulaire, lisez d'abord [Centre de compte](../account-center.md)Si vous n’avez besoin que de l’application In-Flow, lisez [Ajouter des comptes](../add-account.md).

## Les liens d’échange

Si vous n’avez pas encore un compte d’échange, utilisez ces TradeArk Enregistrement d’abord :

- [OKX Lien de l’enregistrement](https://www.okx.com/join/TradeArk)
- [Binance Lien de l’enregistrement](https://www.binance.com/join?ref=TradeArk)
- [Bitget Lien de l’enregistrement](https://partner.bitget.com/bg/signalhors)
- [Bybit Lien de l’enregistrement](https://www.bybit.com/invite?ref=4LORQ0)
- [Gate.io Lien de l’enregistrement](https://www.gateport.business/share/SIGNALHO)

## Pourquoi vous avez besoin de clés

TradeArk Utilisez les clés API pour lire les balances, lire les positions et soumettre des transactions sur le compte de change que vous choisissez.

!!! warning "Never enable withdrawal"
    Lors de la création d'une clé API, donnez seulement les permissions minimales nécessaires pour le trading et les lectures.

## Une clé API peut souvent couvrir plusieurs marchés

Pour la plupart des échanges, une clé API peut charger les données de spot et de swap. L'exception est que certains échangent des environnements ou marchés séparés et nécessitent des clefs différents pour différents scores.

## Avant que vous commenciez

- Gardez la fenêtre de clé finale ouverte jusqu'à ce que vous finissez par copier la clé API et le secret dans TradeArk.
- Préférez les certificats de testnet ou de démo pour la première connexion.
- Si l’échange nécessite un mot de passe ou une parole API, sauvegardez-le avec la clé immédiatement.
- Les étiquettes et les boutons sur les sites de change peuvent changer au fil du temps, mais le flux reste largement le même.

## Les tutoriels spécifiques

1. [OKX](okx.md)
2. [Binance](binance.md)
3. [Bitget](bitget.md)
4. [Gate.io](gate.md)
5. [Bybit](bybit.md)
6. [Ajouter les clés à TradeArk](tradeark.md)

Commande recommandée : Créer la clé sur l'échangement d'abord, puis retourner à TradeArk et compléter le test de connexion avant d'enregistrer le compte.
