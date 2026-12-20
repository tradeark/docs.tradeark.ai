# Avviare il trading automatico

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/guides/auto-trade-launcher/)

`One-Click Auto Trade` è il rapido lanciatore all'interno del menu AI a destra della zona di diagramma. non è "postare un ordine di mercato per me ora". è "creare e avviare rapidamente le attività automatiche per il simbolo corrente, il calendario corrente, e gli account che hai selezionato".

## Come appare il dialogo di lancio

![One-click auto trade launch dialog](../assets/ui/en/auto-trade-launcher.png)

Questo dialogo mette i parametri di startup più frequenti su uno schermo:

- Il conto selezionato
- Il capitale totale
- Il Levante
- Il Margine
- Regola di monitoraggio
- Analisi del tempo
- Filtrare il simbolo e selezionare multi-simbolo
- Percentuale di assegnazione per simbolo

La linea in cima, come `BYBIT / NOTUSDT / 1h`Questo significa che il lanciatore è ereditato lo scambio, il simbolo e il tempo che il tuo grafico mostra attualmente.

## Come appare il modulo multi-simbolo

![Multi-symbol auto trade setup](../assets/ui/en/auto-trade-launcher-multi-symbol.png)

Se si desidera monitorare più di un mercato, questo dialogo può diventare un multi-simbolo lanciatore direttamente:

- Puoi scegliere fino a 10 simboli contemporaneamente.
- Ogni simbolo può avere il proprio rapporto di allocazione del capitale.
- Il `Rebalance` Il pulsante in alto a destra può redistribuire i simboli attualmente selezionati.
- Scambiare tra `Swap / Spot` solo cambia il campo del filtro. non ritorna silenziosamente le assegnazioni già impostate.

## Cosa fa veramente questo passo

Quando si fa clic sul pulsante di avvio, il sistema crea o riavvia i compiti Bot per gli account e i simboli selezionati e li avvia automaticamente.

Questo significa:

- Non si analizza solo una volta e si ferma.
- Non si pone solo un ordine e si ferma.
- Se hai selezionato i conti da più scambi, il sistema li divide in compiti specifici per lo scambio.
- Se un simbolo non può essere corrisposto sul cambio di destinazione, viene spento invece di costringere la missione sbagliata a essere creato.
- Dopo un lancio di successo, l'UI apre il pannello dettagliato Bot prima in modo che si possono controllare immediatamente i log e i parametri. [Il commercio auto](auto-trade-tab.md) per la gestione continua.

## Questi parametri sono più

### Conti

Selezionare solo le account testnet prima. una volta che sono coinvolti troppo conti, la risoluzione dei problemi diventa molto più difficile.

Se scegli più account allo stesso tempo, il sistema non li fusiona in una sola attività vaga.

### Il capitale totale

Questo è più vicino al “punto totale di capitale disponibile per questa attività automatica”, non un capo di posizione illimitata per trading.

Se si seleziona più simboli, questo capitale totale è ulteriormente diviso in base alle proporzioni di allocazione qui sotto.

### Il Levante

Questo è il rilascio predefinito scritto nella funzione automatica quando viene creato. non significa che ogni ordine futura può superare i limiti di cambio o conto. Se il rilascio richiesto è al di fuori del range consentito, il risultato finale dipende ancora dalla risposta di cambio.

### Il Margine

- `Cross` è più adatto per test precoci perché è più facile da ragionare e meno fragmentato.
- `Isolated` È meglio quando si desidera esplicitamente la separazione di rischio per posizione.

### Regola di monitoraggio

- `Fixed interval analysis`Fare un controllo su una cadenza di minuto fissa.
- `Analyze again after flat`Attendere fino a chiudere la posizione precedente prima di iniziare il prossimo ciclo.

Se stai ancora validando il flusso di lavoro, preferisci `Fixed interval analysis` Il ritmo è più facile da prevedere.

### Analisi del tempo

Questo determina quale tempo la compito automatico continuerà a utilizzare dopo il lancio. di solito dovrebbe corrispondere al tempo mostrato nel grafico quando lo avete spinto, a meno che non abbiate una ragione chiara per separarli.

### Selezione e assegnazione dei simboli

È possibile scegliere uno o più simboli.Se si sceglie più, non dimenticare di rivedere il percentuale diviso per ogni simbolo.

Se questo è il tuo primo tentativo, mantenere solo un simbolo selezionato invece di riempire tutti i 10 slot immediatamente.

## Dove controllare dopo il lancio

![Auto-trade task list](../assets/ui/en/auto-trade-panel.png)

Dopo un lancio di successo, il pannello dettagliato del Bot appare di solito per la prima volta.Questo è il primo posto per rivedere i log iniziali, i parametri e il tempo di analisi successiva.

Poi tornare al fondo [Il commercio auto](auto-trade-tab.md) Verificare tre cose:

- Se la missione è stata creata davvero.
- Se lo stato attuale è `running`, `analyzing`o `stopped`.
- Se il profitto, la percentuale di guadagno e il tempo di analisi successivo stanno cambiando normalmente.

Se è necessario adattare parametri più dettagliati in seguito, inserire le impostazioni dettagliate per la funzione corrispondente dai pulsanti di azione sul lato destro della lista di attività.

## Utilizzo consigliato per la prima volta

1. Selezionare un solo account testnet.
2. Scegli un solo simbolo.
3. Utilizzare il capitale minimo e relativamente basso livello.
4. Lascia che si muova per un po 'e osservare lo stato di compito più la storia.
5. Solo dopo questo dovresti gradualmente aumentare il numero di simboli e la dimensione del capitale.

!!! warning "Do not treat it as one-click managed trading"
    Il valore di questo pulsante è che accelera la startup delle attività. non rimuove la necessità di confermare le autorizzazioni del conto, il tipo di mercato, l'erogazione, TP / SL o differenze specifiche per lo scambio.

SuccessivoContinua con [Il commercio auto](auto-trade-tab.md) o [AI e l’automazione](ai-automation.md).
