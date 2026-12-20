# Collegare le chiavi API

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/guides/connect-exchange-keys/)

Questo set di guida si concentra su una sola cosa: come creare le chiavi API in modo sicuro e come collegare quelle chiavi a TradeArk.

Se vuoi la spiegazione di campo per campo del modulo, prima leggere [Centro di conto](../account-center.md)Se hai solo bisogno di un flusso in-app, leggi [Aggiungi conti](../add-account.md).

## Il link di scambio

Se non hai già un conto di cambio, utilizza questi TradeArk Il link di registrazione prima:

- [OKX Il link di registrazione](https://www.okx.com/join/TradeArk)
- [Binance Il link di registrazione](https://www.binance.com/join?ref=TradeArk)
- [Bitget Il link di registrazione](https://partner.bitget.com/bg/signalhors)
- [Bybit Il link di registrazione](https://www.bybit.com/invite?ref=4LORQ0)
- [Gate.io Il link di registrazione](https://www.gateport.business/share/SIGNALHO)

## Perché hai bisogno di chiavi

TradeArk Utilizzare le chiavi API per leggere i bilanci, leggere le posizioni e inviare le transazioni sul conto di cambio che scegli.

!!! warning "Never enable withdrawal"
    Quando si crea una chiave API di scambio, concedere solo le autorizzazioni minime necessarie per il trading e la lettura del conto.

## Una chiave API può spesso coprire diversi mercati

Per la maggior parte degli scambi, una chiave API può caricare sia i dati di spot che gli scambi. L'eccezione è che alcuni scambiano ambienti o mercati separati e richiedono chiavi diversi per scopi diversi. In questo caso, creare una chiave dedicata per mercato o per ambiente.

## Prima di iniziare

- Mantenere aperto la finestra di chiave finale fino a quando non si è completato il copia della chiave API e segreto in TradeArk.
- Preferisci testnet o credenziali demo per la prima connessione.
- Se l’intervento richiede una password o un passaporto, salverlo con la chiave immediatamente.
- Le etichette delle schermi e dei pulsanti sui siti di scambio possono cambiare nel tempo, ma il flusso rimane ampiamente lo stesso.

## Tutorial di scambio

1. [OKX](okx.md)
2. [Binance](binance.md)
3. [Bitget](bitget.md)
4. [Gate.io](gate.md)
5. [Bybit](bybit.md)
6. [Aggiungi le chiavi TradeArk](tradeark.md)

Ordine raccomandato: creare la chiave sul cambio prima, quindi tornare a TradeArk e completare il test di connessione prima di salvare l'account.
