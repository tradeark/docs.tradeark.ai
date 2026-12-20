# Ordine rapido IA

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/guides/ai-quick-order/)

Questo modale è la striscia di conferma tra la carta di risultato AI e una presentazione reale. il suo valore non è quello di sfuggire alla sentenza per voi, ma di pre-infiammare le indicazioni di prezzo che l'AI ha già concluso in modo da non avere bisogno di digitare tutto di nuovo.

![AI quick order modal](../assets/ui/en/ai-quick-order-modal.png)

## Dove questo modello proviene

Quando si riceve una carta di [Analisi di base](ai-chart-analysis.md)Cliccando `Quick Long` o `Quick Short` A fondo si apre questo modulo.

- Se la Cattedrale è un'invalidità, il modulo `Long`.
- Se la persona è in grado di sopportare, il modulo `Short`.
- Se non siete d'accordo con la direzione dell'AI, è ancora possibile spostarla manualmente al vertice del modale.

## Quali valori vengono compilati automaticamente

Questo modale cercherà di riempire questi valori per voi prima:

- Il corrente `symbol` e lo scambio.
- La direzione che ha fatto AI.
- Il default attuale.
- Il prezzo di riferimento TP/SL derivato dal supporto e dalla resistenza.
- I conti che sono attualmente selezionati; se nessuno è stato selezionato prima, un account disponibile viene selezionato per voi.

Nel corso della sua applicazione, quando si scende il lato `Short` Torna a `Long`I valori TP / SL sono ricalcolati in base a questo. non è solo un cambiamento di colore sul pulsante.

## Quali valori devi ancora confermare

La cosa più semplice da malintendere è questa: `Quantity` Non è compilato automaticamente.

Prima di inviare, è ancora necessario confermare almeno questi articoli da soli:

- Quale quantità dovrebbe essere utilizzata?
- Se solo gli account che si desidera sono ancora selezionati.
- Il prezzo corrisponde al mercato attuale e alle autorizzazioni del conto.
- Se le referenze TP / SL si adattano al limite di rischio.

Se seleziona più account contemporaneamente, il pulsante di conferma non significa “solo un ordine”.

## Cosa succede dopo aver confermato

Dopo aver cliccato sul pulsante di conferma, il sistema funziona in questo ordine:

1. Invia un ordine di mercato aperto per ogni account selezionato, uno per uno.
2. Per gli account in cui l'apertura è riuscita, si aspetta brevemente e poi invia TP / SL in un passo separato.
3. Aggiunge il successo e i risultati falliti tornano al modello attuale.

Questo porta ad un fatto importante: `open order succeeded` e `TP / SL succeeded` Non è la stessa azione atomica.

Se un account si apre con successo ma il passo successivo TP / SL fallisce, il modale segnalerà chiaramente un successo parziale invece di pretendere che l'intero processo sia stato completato pulito.

## Cosa vedrai durante la presentazione

Una volta iniziata la presentazione, un pannello di registrazione in tempo reale si espande sul lato destro del modale.

- Quale account sta inviando un ordine aperto.
- Il quale ha già aperto con successo.
- Dove il TP / SL ha avuto successo o fallito.
- Il risultato finale è stato un successo totale, un fallimento parziale o un fallimento totale.

Se tutto è successo, l'UI si sposta automaticamente al [Posizioni Tab](positions-tab.md) Se c'è un fallimento parziale, il modale rimane aperto in modo da poter continuare a leggere il log e adattare l'ingresso.

## Utilizzo consigliato per la prima volta

1. Mantenere solo un account testnet selezionato prima.
2. Inserisci una piccola quantità manualmente e confermi che non hai sbagliato l'unità o il lato.
3. Non trattare i valori forniti da AI come obbligatori. verificare prima contro il grafico.
4. Dopo la sua consegna, si concilia immediatamente [Posizioni Tab](positions-tab.md) e [Storia di ordine Tab](order-history-tab.md).

!!! warning "This is not no-confirmation trading"
    Il modulo di ordine veloce AI fa solo il compilazione più veloce. non rimuove la necessità di confermare la quantità, la selezione del conto e le ipotesi di rischio da soli.

SuccessivoContinua con [Il giusto ordine](order-panel.md) o [Un clic per il commercio auto](auto-trade-launcher.md).
