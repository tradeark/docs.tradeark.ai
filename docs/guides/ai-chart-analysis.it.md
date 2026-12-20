# Analisi IA

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/guides/ai-chart-analysis/)

Questo gruppo di pulsanti è il punto di ingresso più veloce all'interno della zona di diagramma. è progettato per il flusso di lavoro "vedere prima il simbolo corrente, poi immediatamente chiedere un modello per una valutazione tecnica", invece di girare attraverso il dialogo delle impostazioni superiori.

## Come appare l’ingresso

![Bottom-right AI menu](../assets/ui/en/ai-fab-panel.png)

Questo gruppo di ingresso ha tre strati di utilizzo:

- Clicca su una scheda modello per analizzare il simbolo corrente con solo un modello.
- Clicca `Analyze with All Models` Confronto di vari modelli in un mercato simile.
- Clicca `One-Click Auto Trade` Per accedere al lanciatore automatico.

!!! tip "Two trigger styles"
    Il piccolo basso destro `AI` Il pulsante può spingere l'analisi predefinita direttamente. spingendo sopra espande il menu completo, che è meglio quando si desidera scegliere un modello esplicitamente o aprire l'automazione.

## Cosa succede dopo l’analisi

![AI analysis in progress](../assets/ui/en/ai-analysis-loading-glm-5-1.png)

Dopo l'analisi inizia, la zona del grafico entra in uno stato di attesa.

- Il pulsante AI a destra si sposta in uno stato di caricamento.
- Un'immagine di scansione sul grafico.
- Il simbolo e il tempo attuale rimangono invariati, e il risultato viene aggiunto al grafico corrente quando ritorna.

Questo passo può richiedere alcuni secondi o molto più a seconda del fornitore di modelli, delle condizioni di rete e della lunghezza corrente. non continuare a fare clic su diversi modelli durante il carico, oppure diventa difficile dire quale richiesta ha prodotto il risultato finale.

## Come leggere la scheda di risultato

![AI analysis result card](../assets/ui/en/ai-analysis-result-card.png)

Dopo l'analisi, una scheda di risultato appare sul lato sinistro del grafico.

- `Primary model`Quale modello è stato effettivamente utilizzato per la produzione finale.
- `Bullish / Bearish / Neutral`Il giudizio di A.
- `Strength`Un riferimento numerico per quanto forte sia tale visione.
- `Pattern`Un’etichetta strutturale come la continuazione, il pullback o la consolidazione.
- `Summary`Una conclusione compressa, leggibile per l’uomo, basata sul contesto multi-tempo e indicatore.
- `Support / Resistance`Le principali aree di prezzo che valga la pena guardare.

## Cosa significa il pulsante sottostante sulla scheda

Il `Quick Long` o `Quick Short` Il pulsante al fondo della scheda di risultato non si esaurisce e invia immediatamente un ordine.

Si apre il [Il modulo di ordine rapido](ai-quick-order.md) e pre-completato da:

- La direzione proposta da AI
- L’attuale default
- Valori di riferimento TP / SL derivati dal supporto e dalla resistenza
- I conti attualmente selezionati, o un account predefinito se uno non è stato selezionato prima

Ma un dettaglio importante rimane: `Quantity` non è compilato automaticamente. si deve ancora rivedere e inserire da soli.

In altre parole, questo passo è più vicino a “utilizzare la produzione di AI per compilare il modulo più velocemente”. Se l’ordine è effettivamente presentato è ancora deciso all’interno del modulo dell’ordine.

## Un ordine di utilizzo più sicuro

1. Confirmare che il tipo di cambio, il simbolo e il tempo sono corretti.
2. Eseguire un modello che si affida prima, e vedere se la direzione e il sintesi hanno senso.
3. Decidere se fare clic `Analyze with All Models` Per il cross-check.
4. Solo se il risultato corrisponde ampiamente alla lettura del tuo grafico dovresti procedere al flusso di ordine veloce o auto-trade.

## Quando non dovresti seguire direttamente

- Non hai confermato se il tuo account è un account testnet.
- Non hai ancora completato con successo un ordine manuale.
- Hai solo guardato la conclusione dell'AI e non hai esaminato la struttura del grafico e le schede di storia sottostante.

Successivo, andate a [Il modulo di ordine rapido](ai-quick-order.md), [Un clic per il commercio auto](auto-trade-launcher.md)o [Il trading manuale](manual-trading.md).
