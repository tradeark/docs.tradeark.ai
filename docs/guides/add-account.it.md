# Aggiungere conti

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/guides/add-account/)

Questa pagina si concentra su una sola cosa: come collegare un account attraverso l'UI e confermare che può leggere i bilanci, leggere le posizioni e passare un test di connessione.

![Account center](../assets/ui/en/account-modal.png)

## Dove entrare questo flusso

1. Apriamo il locale.
2. Clicca su `Accounts` Il pulsante nella parte superiore destra.
3. Nella finestra di gestione del conto, clicca `Add Account`.

Se si desidera una spiegazione di campo per campo dei pulsanti e formare in quella finestra, leggere [Centro di conto](account-center.md) Prima di tutto.

Se questo è il tuo primo test, aggiungere solo un account di testnet è sufficiente.

## Scambi e differenze di campo

| Exchange | richieste `passphrase` | Nota |
| --- | --- | --- |
| OKX | Sì | È meglio valutare la connettività nel trading simulato prima |
| Binance | No | Spot testnet e futures testnet sono sistemi separati |
| Bybit | No | Demo / testnet è supportato |
| Bitget | Sì | I conti UTA sono i migliori al momento |
| Gate.io | No | I punti e gli scambi possono comportarsi come se condividessero una piscina |

## Precedente Articolo precedente: Creare le chiavi API

- Non permettere il permesso di ritiro.
- Permette solo le autorizzazioni minime di trading necessarie.
- Preferisci testnet o ambienti demo per la prima connessione.
- Se un cambio utilizza credenziali di prova diversi per spot e swap, non mescolarli.

## Aggiungere un account all'UI

Il flusso raccomandato:

1. Entrate nel locale.
2. Clicca `Accounts` al top.
3. Clicca `Add Account` In questo modulo.
4. Scegliere il cambio.
5. Fill in `API Key` e `Secret Key`.
6. Per `OKX` o `Bitget`Anche in pieno `Passphrase`.
7. Scegli se il tuo account è vivo o testnet.
8. Dopo aver risparmiato, eseguire un test di connessione prima.

## Cosa controllare subito dopo averlo aggiunto

Non effettuare un ordine subito dopo il risparmio. controllare queste tre cose prima:

1. Se l'etichetta del conto mostra correttamente Live o Testnet.
2. Se la pagina di bilanci può leggere i dati.
3. Se posizioni, storia di ordine o storia di posizione possono restituire i dati.

Se tutti e tre sono normali, procedere al trading manuale.

## Batch test di tutti i conti

La finestra conta fornisce un `Test All` Un’azione utile in queste situazioni:

- Hai appena importato conti da diversi scambi.
- Non sei sicuro quali sono vivi e quali sono testnet.
- Hai aggiornato una chiave API e vuoi controllare tutto insieme.

Prima di effettuare un test, assicurarsi che le autorizzazioni API di tali account siano corrette.

## Come fare test versus live

Ai sensi delle attuali convenzioni di progetto:

- I conti segnati come `testnet` In primo luogo, deve essere utilizzato per la validazione e la pratica.
- I conti segnati come `live` Si deve usare solo dopo aver già confermato il flusso di lavoro.

!!! warning "Do not assume one credential set covers every environment"
    Alcuni scambiano testnet spostato, testnet swap e accesso API dal vivo a sistemi di credenza separati. Ogni volta che un API di lettura segnalerà un errore di permesso, verifica se l'ambiente e la chiave si adattano prima di assumere il prodotto è sbagliato.

## Checklist dopo aver aggiunto un account

Dopo aver aggiunto un account, completare almeno questi tre controlli:

1. Leggi il bilancio
2. Leggi le posizioni.
3. Leggi la storia dell'ordine o la storia della posizione.

Una volta che tutti e tre riusciranno, continuano a [Il trading manuale](manual-trading.md).

Se poi hai bisogno di accesso scriptato ai conti salvati, vai a [Appendice di API (Advanced)](../reference/api.md).
