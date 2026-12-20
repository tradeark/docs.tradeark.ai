# IA e automazione

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/guides/ai-automation/)

TradeArk Non è solo una pagina di trading manuale. fornisce anche una superficie di esecuzione locale per i flussi di lavoro AI e le attività automatizzate.

![AI model management window](../assets/ui/en/ai-settings.png)

Se si intende lasciare un'output locale esterna inviare azioni, leggere [Firewall di rischio IA](ai-firewall.md) La finestra modello spiega come collegare i fornitori di AI; la pagina firewall spiega come limitare ciò che ogni cliente di AI è autorizzato a fare dopo che il modello inizia a fare richieste.

## Due modi comuni di utilizzo

### 1. Analisi con conferma umana

Questo metodo è adatto per nuovi utenti:

- L’IA analizza il mercato e genera suggerimenti.
- Controlla il lato, la quantità, l'erba e TP / SL nell'UI.
- Concludi manualmente l’esecuzione finale.

### 2. Il motore automatico di Booth

Questo modo è adatto agli utenti che hanno già validato account, impostazioni di mercato e controlli del rischio:

- Configure un fornitore AI prima.
- Lascia che l'UI locale o gli script chiamano il flusso di analisi.
- Utilizzare i compiti bot per monitorare il mercato su un programma e eseguire la logica strategica.

## Le prime due cose da fare in UI

Se si utilizza principalmente l'AI attraverso l'interfaccia, iniziare con questi due passaggi:

1. Clicca sul top `AI` Buttoni e entrate nella finestra di gestione del modello.
2. Testare la connettività del modello prima, quindi decidere se fare il modello predefinito.

Se si desidera un'introduzione di campo per campo in quella finestra, andare direttamente a [Il modello di centro](ai-model-center.md).

L’analisi AI e l’auto-trading sono significativi solo dopo che la connessione modello è in funzione.

## Cosa può fare la finestra di gestione del modello AI

Dal lato visualizzato nella fotocamera, le funzioni più comuni sono:

- Scopri i modelli attualmente configurati.
- Aggiungi un nuovo modello.
- Imposta il modello default.
- Test di connettività per un modello specifico.
- Modifica dell'URL di base API, chiave API, nome del modello e istruzioni per il sistema.
- Salva i cambiamenti.

## Articoli di configurazione comuni per i bot automatizzati

Sulla base dell'UI corrente, le attività automatizzate di solito girano intorno a questi elementi:

- Scambio e conti
- Uno o più simboli
- Frequenza di TIME / TRIGGER
- Dimensioni di capitale
- Modalità di margine e margine
- La strategia di TP/SL
- Tempo di raffreddamento, soglie di rischio e restrizioni di direzione

I bot multi-simboli possono solitamente definire una relazione di allocazione individuale per ogni simbolo invece di forzare un divario uguale.

## I punti di ingresso all'interno della zona

Oltre al top `AI` Il pulsante, la zona di diagramma contiene anche le entrate veloci legate all'IA nel angolo inferiore destro.

- Inizia rapidamente l’analisi del simbolo.
- Controllare diversi modelli nello stesso mercato per la comparsa.
- L’automazione di ingresso scorre direttamente dal grafico.

Se vuoi vedere come appare ogni pulsante, lo stato di caricamento e la scheda di risultato, vai direttamente [Analisi di base](ai-chart-analysis.md).

Se hai già un risultato AI e vuoi vedere cosa appare dopo aver cliccato sulla scheda di risultato, quali valori vengono compilati automaticamente e cosa succede dopo la conferma, vai direttamente a [Il modulo di ordine rapido](ai-quick-order.md).

Se vuoi il flusso di lavoro completo per la scheda `One-Click Auto Trade` Buttone, andate direttamente [Un clic per il commercio auto](auto-trade-launcher.md).

Per l'uso giornaliero, le attività automatiche vengono principalmente riviste e gestite dal fondo [Il commercio auto](auto-trade-tab.md).

Se sei ancora nuovo al prodotto, trattare l'AI come una striscia di osservazione aggiuntiva prima, non come qualcosa che dovrebbe decidere tutto per te.

## I fatti che dovete confermare prima dell'automazione

!!! warning "Do not skip this step"
    Prima di effettuare l’automazione, è necessario verificare manualmente:

    1. Le autorizzazioni sono corrette.
    2. Il percorso di prova è corretto.
    3. Il simbolo e il tipo di mercato sono corretti.
    4. Gli ordini manuali possono avere successo.
    5. TP / SL funziona davvero nel tuo ambiente di scambio mirato.

## Ordine di roll-out

1. Modalità di lettura: iniziare leggendo solo i dati del mercato.
2. Modalità di suggerimento AI: lasciate che l'AI suggerisca, ma non inviare ordini automaticamente.
3. Automazione a piccola scala su testnet: eseguire i Bots solo in testnet.
4. Piccola roulette: inizia con il minimo di capitale.
5. Il simbolo di scala e il capitale sono dimostrati solo dopo la stabilità.

## Consigli di automazione

- In modalità di capitale fisso, trattare `positionSize` come totale capitale della strategia, non come dimensione infinito di un unico commercio.
- Qualsiasi pannello statistico è solo una riferimento. riempimento reale e realizzato PnL dovrebbe essere sempre confermato contro le risposte di scambio e la storia.
- Quando i mercati si muovono violentemente, priorizzare i log di automatizzazione cross-check contro la storia dell'ordine.

## Limitazioni quando si connette strumenti AI esterni

Se si connette TradeArk per OpenClaw, Claude Code, Codex, o qualsiasi altro flusso di lavoro locale, tenere presente questo limite:

- Preferisce memorizzare i credenziali all'interno del locale esecutore.
- Quando possibile, utilizzo `account_id` In alternativa, inviare le chiavi su ogni richiesta.
- Inizia con le autorizzazioni di lettura sul lato AI e espande gradualmente l'accesso alla scrittura.

Per il flusso completo di creazione di clienti nominati, la definizione del contenuto dell'account, la definizione dei limiti pre-trade e la comprensione delle azioni di vigilanza, proseguire con [Firewall di rischio IA](ai-firewall.md).

Solo quando hai bisogno di un'integrazione AI scritta o di un flusso di lavoro esterno dovresti rivedere [Appendice di API (Advanced)](../reference/api.md).
