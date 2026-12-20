# Pannello ordini

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/guides/order-panel/)

Il pannello di ordine giusto è l'area in tutto l'UI dove si deve operare con maggiore attenzione. è responsabile della presentazione del ordine reale, e mantiene anche gli strumenti di pulizia del pacchetto.

![Right order panel](../assets/ui/en/order-panel.png)

## Cosa contiene questo pannello

- Un selettore di account con supporto multi-account.
- `Open / Close` di scambio.
- `Long / Short` Conversione o vendita in modalità spot.
- `Market / Limit / Trigger` Tipo di scambio.
- Prezzo, prezzo di scansione, quantità, livelli e campi di modalità margine.
- A `TP / SL` Il togglio.
- Il pulsante di presentazione.
- Un pulsante di aggiornamento.
- I principali strumenti di batch, come chiudere un clic e annullare un clic per gli ordini aperti.

## Ordine di utilizzo per la prima volta

1. In primo luogo, conferma che il tipo di cambio, il mercato e il simbolo sono corretti.
2. Scegli un account test qui.
3. Scegli se sei `opening` o `closing`.
4. Scegli la direzione.
5. Scegli il tipo di ordine.
6. Inserisci la quantità e solo allora impostare il modo di leverage e margine se necessario.
7. Possibilità `TP / SL` Quando è necessaria la protezione.
8. Dopo la presentazione, verifica immediatamente il risultato dalle posizioni di fondo, ordini e schede di storia.

## I più semplici errori in questo settore

- Per non controllare i chip di conto selezionati.
- Il reverso `Open` e `Close`.
- Il reverso `Long` e `Short`.
- Prova a utilizzare un tipo di ordine che non corrisponde al tipo di mercato attuale.
- Non si capisce che la quantità è attualmente inserita nelle unità di base.

## Quando utilizzare gli strumenti di batch

- Quando si pulisce il rischio attraverso più account contemporaneamente.
- Quando è necessario chiudere tutte le posizioni attuali rapidamente.
- Quando è necessario annullare tutti gli ordini attualmente aperti in un solo pass.

!!! warning "Batch tools usually have a wider blast radius"
    Verificare sempre i conti attualmente selezionati prima di eseguire. gli errori qui hanno solitamente un impatto più grande rispetto agli errori su un singolo ordine.

SuccessivoContinua con [Posizioni Tab](positions-tab.md), [Ordine aperte](open-orders-tab.md)e [Il trading manuale](manual-trading.md).
