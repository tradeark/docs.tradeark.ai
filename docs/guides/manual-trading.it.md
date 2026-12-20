# Trading manuale

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/guides/manual-trading/)

Il locale TradeArk Il mio è adatto per due cose:

1. Visualizzazione di diagrammi, account, posizioni, ordini e record storici da una sola interfaccia.
2. Completare la posizione manuale dell'ordine, l'installazione TP / SL e le azioni di pulizia del pacchetto sulla stessa pagina.

Se non sei ancora familiarizzato con la pagina, leggi [Il suo Overview](ui-tour.md) Prima di tutto.

## Le aree più valide per capire prima

- Mappa e area di mercato: utilizzato per il simbolo attuale, il tempo e il contesto dei prezzi. [Mappa e Timeframe](chart-workspace.md).
- Conto e area di attività: utilizzato per account collegati, bilanci e status. [Il TAB](assets-tab.md) e [Centro di conto](account-center.md).
- Posizioni e area di ordine: utilizzato per posizioni attuali, ordini aperti, TP / SL, e storia. [Posizioni Tab](positions-tab.md), [Ordine aperte](open-orders-tab.md), [Storia di ordine Tab](order-history-tab.md)e [Storia di posizione Tab](position-history-tab.md).
- Area di ingresso dell'ordine: utilizzato per ordini manuali, livelli, modalità margine e ordini di lancio. [Il giusto ordine](order-panel.md).

## Funzioni di base della zona di ordine corretta

La zona di ordine a destra è il campo di battaglia principale per il trading manuale. le funzioni più comuni sono:

- Selezionare uno o più account.
- Scegliere `Open` / `Close`.
- Scegliere `Long` / `Short`.
- Scegliere `Market` / `Limit` / `Trigger`.
- Introduzione quantità.
- Modalità di ricarica e margine.
- Possibilità `TP / SL`.
- Dopo l'esecuzione, conferma il risultato attraverso le schede inferiori.

## Controllo minimo prima della messa in ordine manuale

!!! tip "Check first, then click"
    1. Il conto corrente è un account testnet?
    2. Il mercato attuale `spot` o `swap`?
    3. Il simbolo è davvero quello che si desidera, come `BTCUSDT`?
    4. La quantità inserita in monete, piuttosto che ciò che si assume erroneamente è contratti o USDT Il nozionale?
    5. La porta, la parte e l’azione aperta/circa sono corrette?

## Tipi di ordine

| Tipo | Utilizzo tipico | Nota |
| --- | --- | --- |
| Ordine di mercato | Esecuzione immediata | Il modo più semplice per verificare che il percorso finito funziona |
| Limitazione Ordine | Rimanere in ordine a un prezzo mirato | richiede un `price` |
| Ordine di trigger | Dopo che il prezzo di trigger è raggiunto | Principalmente destinato ai flussi di lavoro e alle esigenze `trigger_price` più `trigger_direction` |

L'attuale UI ha un supporto più completo per le ordini di scambio su mercati perpetuo. nei flussi di lavoro, preferisce il mercato o limitare gli ordini e fiducia nello stato reale degli assunti.

## Il flusso di trading swap

1. Scegliere lo scambio e `swap`.
2. Selezionare il simbolo e il tempo.
3. Scegliere `buy` o `sell`.
4. Scegliere `open` o `close`.
5. In questo caso, il significato di input è la quantità di base.
6. Imposta il modo di leverage e margine se necessario.
7. Scegli il mercato, la soglia o l'ordine di scatenare.
8. Configure TP / SL dopo l'ordine è aperto se necessario.

## Dove controllare dopo l'esecuzione

Dopo aver messo un ordine, non solo controllare se il pulsante è apparso per avere successo.

- `Positions`Confirmare se è apparsa una posizione reale.
- `Open Orders`Confirmare se un ordine di limitazione o trigger è effettivamente in attesa.
- `Order History`Confirmare se l'ordine è stato inviato e riempito.
- `Position History`Confirmare come la posizione è stata finalmente chiusa.
- `Assets`Confirmare se i bilanci sono cambiati.

## Tipico spot trading

1. Scegliere lo scambio e `spot`.
2. Selezionare il simbolo.
3. Inserisci l’acquisto o la vendita di quantità.
4. Utilizzare un mercato o l'ordine di limito per completare il commercio.
5. Utilizzare batch close o azioni di cancellazione individuali quando necessario.

## TP / SL suggerimenti di utilizzo

TradeArk Il sostegno di impostare i profitti e la perdita per le posizioni. il consiglio principale è:

- Confirmare che la posizione esiste veramente prima.
- Poi impostare TP / SL secondo la direzione lunga o breve.
- Ogni volta che i rapporti di cambio limitano, la dimensione della posizione insufficiente o le diverse capacità di testnet, fiduciate nel risultato dell'API su ipotesi.

All'interno dell'UI, il flusso di lavoro più semplice è aprire prima la posizione e poi utilizzare `TP/SL` Il pulsante nella tabella di posizioni per aggiungere protezione.

## Cancellazione e pulizia a un clic

Le azioni più comuni di pulizia nel trading manuale sono:

- Annullare ordinamenti aperti.
- Rimuovere il TP/SL
- Un clic chiude la posizione di cambio corrente o un clic vende le posizioni attuali.

Il `Batch Tools` La sezione nella parte inferiore del pannello destro può aiutarti a rimuovere rapidamente il rischio su più account, ma sempre verificare nuovamente i conti attualmente selezionati prima di eseguire.

Prima di qualsiasi azione, conferma l'account corrente e il mercato per un altro tempo per evitare di operare sul conto sbagliato.

## Primo esercizio manuale raccomandato

Utilizzare il testnet per completare una sequenza minima prima:

1. Leggi il bilancio
2. Aprire un ordine di mercato minimo.
3. conferma che la posizione appare.
4. Set one TP / SL pair.
5. Eseguire una azione di chiusura o pulizia.

Dopo aver completato questa sequenza, continueremo a [AI e l’automazione](ai-automation.md).

Se vuoi automatizzare queste azioni, vai a [Appendice di API (Advanced)](../reference/api.md).
