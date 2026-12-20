# Firewall IA

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/guides/ai-firewall/)

TradeArk Un firewall di rischio per OpenClaw, Codex, Claude CodeIl suo scopo è semplice: lasciare che l'AI utilizzi la superficie di trading locale senza dare all'IA credenziali di scambio crudo illimitati.

## Inizia in modalità semplice (sviluppo costruito)

Nuovi utenti inizieranno in modalità semplice. Utilizzare il modo di scorrere nella parte superiore destra per aprire l'editor completo. Il tuo browser ricorda la tua scelta. Se la versione installata si apre ancora l'editor originale, passare alla sezione successiva.

1. Selezioni **Impostazione Protezione** e selezionare un account di trading. provare prima un conto demo. per una configurazione esistente, selezionare **Gestione protezione**.
2. Permette almeno una opzione **Set di protezione**.
    - **Limiti di trading** Può applicarsi al **Selezionato Assistente**, **Tutti gli ordini di conto**Quando entrambi sono selezionati, gli ordini AI devono soddisfare entrambi i set di limiti. l'accesso AI inizia come solo lettera. gli account selezionati insieme condividono le nuove autorizzazioni e quote AI. i limiti conta coprono manuale, AI, bot e copiare gli ordini inviati attraverso TradeArk.
    - **Monitoraggio del rischio** Supporta più regole. Scegli una condizione, durata e risposta per ciascuna. Regole predefinite solo per gli avvisi. Configlia un canale di notifica per gli avvisi esterni.
3. Selezioni **Previsioni** per rivedere i conti e le aggiunte proposte. Preview non invia ordini. conferma qualsiasi azione e live account separatamente prima di consentire la protezione.

**Protezione** visualizza una carta per conto con le sue autorizzazioni AI, controlli di ordine e regole di monitoraggio. **Gestione protezione** per aggiungere accesso AI, aggiungere regole o aprire l'editor completo. I cambiamenti alle autorizzazioni condivise di AI influenzano ogni account collegato. **Vedi attività** dimostra solo l'attività del conto e le approvazioni in attesa.

Se si ha accesso, selezionare **Connettersi a** per le istruzioni. l'auto-check può simulare una richiesta bloccata. per verificare che l'assistente utilizza il cliente, inviare un query di lettura sotto quella identità e controllare il nome del cliente e il tempo nel log dell'attività. TradeArk.

## Trova il firewall in studio

Selezioni **Firewall IA** sul lato superiore. utilizzare la navigazione sinistra su schermi ampi o scorrere attraverso le schede su schermi più piccoli. Selezionare un client o monitor per vedere la sua politica nel centro e l'attività a destra.

| TAB | Task |
| --- | --- |
| Panoramica | Controlla i clienti abilitati, monitorare la salute, le richieste e i blocchi entro 24 ore, le approvazioni in attesa e l'attività recente |
| Protezione | Gestire la protezione tramite account di trading, avviare l'attività di configurazione o revisione del conto |
| Accesso IA | Selezioni **+** per aggiungere un cliente e limitare i suoi conti e azioni |
| Protezione in tempo reale | Imposta la guardia dell'account per seguire AI o utilizzare il proprio modo. **+** Scegliere un conto e intervallo di ricerca |
| Azioni | Scopri quali azioni una regola può scatenare |
| Registro di controllo | Verifica delle richieste da parte del cliente |
| Blocco e risposta | Recensione delle richieste bloccate e degli azioni di follow-up |

!!! warning "Check the active mode"
    nel processo di sviluppo, **semplice** e **avanzato** Il controllo sotto la navigazione impone il modo firewall.L'intervista indica quando l'istituto di audit disponibile limita le statistiche.

    Nel corso del processo di sviluppo, Advanced Mode offre tre opzioni. **osservare** Il gioco della politica, **Forza** blocchi di violazione e **Disattivato** interrompe sia le politiche di AI che il monitoraggio del conto. Il switch conserva i congelatori esistenti e non cambia l'account di scambio tra demo e live. I monitor di account configurati indipendentemente riavviano il loro modo quando ri-attivato.

    I cambiamenti di modalità vengono salvati automaticamente dopo qualsiasi conferma richiesta. salvare la regola in attesa prima. nelle versioni più vecchie, abilitare il firewall, selezionare **Il blocco (blocco)** e clic **Salva il firewall**Verificare prima un account demo.

## Sviluppo di protezioni

!!! warning "Version and scope"
    Queste funzionalità richiedono il client aggiornato e il servizio. pubblicare questo manuale non migliora l'installazione. salvare e ricaricare le impostazioni su un account demo prima. Switching to Off o Observe lascia i freni esistenti in posizione.

- **Modalità**Il monitor eredita il modo globale a meno che non lo superate. osservare i record di match senza annullare ordini, chiudere posizioni o congelare account. In Enforce, gli account sono abilitati per coprire gli ordini inviati attraverso TradeArk da API clienti, AI, copia trading e bot. Ordini inviati direttamente a un'interfaccia sono fuori di questo portafoglio.
- **Il bilancio**. Imposta i limiti di ordine e giornalieri nozionali, il livello e i limiti duplicati, ridurre solo la modalità o un requisito fresco. I limiti giornalieri utilizzano UTC e stimato nozionale alla presentazione. Richieste rifiutate o temporanee possono consumare capacità.
- **Dati e lacune**Drawdown utilizza il punteggio registrato dell'attività stimata, calcolata da USD, USDT e bilanci USDC più derivati non realizzati P&L. Depositi e ritiri influenzano questa stima. i dati mancanti interrompono le condizioni sostenute. permette il controllo della freschezza per bloccare nuove esposizioni durante gli scavi.
- **Approvazione e scala**. approva entro cinque minuti. il prossimo monitor passa di nuovo le condizioni. riavviare chiari in attesa di approvazioni. una posizione singola chiusa richiede un simbolo e lato indifferente. una conta chiusa può influenzare ogni posizione di scambio. Verificare i fallimenti parziali e gli orari al cambio prima di ritirarsi.
- **Protezione necessaria**Un prezzo di scansione non stabilisce copertura TP/SL allegata. una regola di protezione obbligatoria blocca gli scambi quando l'interfaccia di ordine non può verificare la protezione richiesta.

## Cosa protegge il firewall

Il firewall si trova tra un cliente AI e scambiano azioni di scrittura come:

- Posizionare un ordine
- Cancellare un ordine
- Annullare tutti gli ordini aperti
- Posizioni chiuse
- Modifica di margine o di livelli

Le normali lettura come bilanci, posizioni, storia, simboli e dati di mercato possono rimanere sulla stessa macchina locale che prima.

## Le due strati

TradeArk Utilizzare due strati invece di uno:

### 1. Pre-trade politica

Prima di inviare una richiesta scritta all’intervento, TradeArk Si può valutare:

- che il cliente è autorizzato a toccare
- Quali strade sono ammesse
- Quali tipi di mercato o simboli sono consentiti
- Il tetto di Levante
- Quantità max nozionale
- Limitazioni giornaliere o di tasso

Se la richiesta è fuori scala, viene bloccata localmente prima che lo veda il cambio.

### 2. Post-trade di vigilanza

Dopo l'esposizione esiste, una seconda striscia locale può continuare a guardare i bilanci, gli ordini aperti e le posizioni.

- Alzare un allarme
- Annullare gli ordini aperti
- Svolta di flattamento
- Congelare il cliente
- Riscaldare il conto colpito

Questo significa che il firewall non è solo sul blocco di cattive richieste in avanti. può anche reagire quando un flusso di lavoro precedentemente accettato inizia a girare in territorio insicuro.

## Tipico flusso di setup

Se si desidera collegare un'output locale di AI esterna, l'ordine di routing più sicuro è:

1. Creare un cliente chiamato AI nell'UI web locale.
2. Legare solo ai conti salvati che il flusso di lavoro dovrebbe utilizzare.
3. Mantenere la portata stretta in primo luogo.
4. Imposta limiti di livelli, quantità, nozione e frequenza prima di consentire gli scritti.
5. Generare le istruzioni pronte a pasto o client dall'UI.
6. Inizia con il comportamento di lettura o testnet prima.
7. Permesso di scrivere rotte reali solo dopo che il percorso completo è valido.

## Quali operatori devono verificare

Prima di fidarsi di un flusso di lavoro AI con gli scrittori dal vivo, conferma:

- Il conto target è il giusto
- Il tipo di mercato e il livello di scala sono corretti
- Le autorizzazioni di scambio corrispondono al flusso di lavoro previsto
- Gli ordini manuali sono già riusciti nello stesso ambiente
- Il comportamento TP/SL è stato verificato in questa impostazione esatta
- Le azioni di Watchdog sono comprese prima della prima corsa dal vivo

## I limiti importanti

Il firewall migliora il controllo, ma non sostituisce il giudizio dell'operatore.

- Non trasforma una cattiva strategia in una buona.
- Non si fissa un conto di cambio con permissioni troppo ampie.
- Non rimuove la necessità di validazione del testnet.
- Non dovrebbe essere trattato come permesso di scappare il piccolo rotonda.

## Guida pratica

- Preferisce `account_id` e salvare i conti locali invece di inviare le chiavi crude in ogni richiesta.
- Utilizzare un client chiamato AI per flusso di lavoro, bot o operatore invece di condividere uno token su tutto.
- Rota o revoca il cliente rapidamente quando un flusso di lavoro cambia proprietà o scopo.
- Se un flusso di lavoro ha solo bisogno di analisi, tenere lo letto e non esprimere le rotte scritte in alcun modo.

## Dove continuare

- Per il modello di fornitore, proseguire con [Il modello di centro](ai-model-center.md).
- Per i caratteri di posta, proseguire con [Analisi di base](ai-chart-analysis.md).
- Per i dettagli di integrazione e il comportamento della strada, proseguire con [Appendice di API (Advanced)](../reference/api.md).
