# OKX

> Traduction automatique. Vérifiez la version anglaise avant toute opération. [English](https://docs.tradeark.ai/guides/connect-exchange-keys/okx/)

Utilisez cette page pour créer un OKX Le feu pour TradeArk.

Si vous n’avez pas déjà un OKX Enregistrez-vous ici d’abord :

[OKX Lien de l’enregistrement](https://www.okx.com/join/TradeArk)

ouvert le OKX Page de l’Api :

`https://www.okx.com/account/my-api/batch-add`

## Créez la clé

1. Signature à OKX Ouverture de la page API.
2. Remplissez les champs nécessaires pour créer la clé API.

![OKX API creation form](../../assets/exchange-api/okx-create-form.png)

3. Pour le champ IP, entrez une liste blanche seulement si vous avez vraiment un environnement IP fixe comme un serveur. Si vous travaillez normalement derrière les changements d'IP résidentiels ou VPN, ne bloquez pas la clé à une adresse instable.
4. Donnez seulement la permission de trading. ne permettez pas le permis de rétractation. Complétez la vérification 2FA requise ou par courrier électronique pour terminer la création.

![OKX created API key](../../assets/exchange-api/okx-created-keys.png)

!!! warning "Copy the credentials immediately"
    Les clés et secrets de l'API sont des créances sensibles. ne partagez pas les images d'écran, ne les mettez pas dans des outils de chat non sécurisés et ne les laissez pas exposées sur l'écran plus longtemps que nécessaire.

Une fois la clé créée, continuer à [Ajouter les clés à TradeArk](tradeark.md).
