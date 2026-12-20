# FAQ

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/reference/faq/)

## 1. La pagina non si apre: cosa devo controllare prima?

Verificare se il servizio locale è online prima:

```bash
curl -fsS http://127.0.0.1:38182/health
```

Se il controllo della salute fallisce, non iniziare colpendo la pagina frontend.

## 2. Perché posso aprire la pagina, ma il bilancio non riesce?

Di solito dovresti controllare queste categorie prima:

- L'ambiente dell'account è sbagliato, ad esempio una chiave dal vivo è stata configurata con `testnet=true`.
- Le credenziali di spot e swap non sono le stesse.
- La chiave API non ha abbastanza permissioni.
- A richiesto `passphrase` Non è stato riempito.

## 3. Perché è il Windows Rilasciare un ZIP invece di un installer?

Il presente primario Windows Il portale è il ZIP: `tradeark_windows_portable.zip`I suoi vantaggi sono la semplicità, nessuna dipendenza amministrativa e il comportamento di estrazione diretta, che si adatta a un browser locale.

Se vuoi aggiornare le istruzioni, vai direttamente [Aggiornamento e manutenzione](../guides/update-maintenance.md).

## 4. Dove si fa Windows Dopo la startup?

In caso di default si apre:

```text
http://127.0.0.1:38182/
```

## 5. Perché il testnet funziona, ma il trading dal vivo fallisce?

Perché molti scambi separano testnet e ambiente vivo completamente: gli host, le autorizzazioni, le chiavi e i sistemi di account sono tutti diversi.

## 6. Come possono accedere le altre persone alla pagina a Linux Il server?

Due condizioni devono essere vere:

1. TradeArk Si ascolta e si muove normalmente.
2. Il firewall o il gruppo di sicurezza consente un port `38182`.

Poi accedi con:

```text
http://<server-ip>:38182/
```

## 7. GitHub Pages può eseguire l'intero sito web del progetto direttamente?

Non GitHub Pages può ospitare solo un sito di documentazione statica. non può eseguire il backend di questo progetto e non può sostituire l'esecutore locale.

## 8. Dopo aver separato il sito doc e il sito principale, dove scaricare i link in diretta?

La divisione raccomandata è:

- GitHub Pages ospita la documentazione.
- Installare script, ZIP, DMG e Linux I binari rimangono nella zona di download principale [Il tuo lavoro / #install](https://tradeark.ai/#install) o su GitHub.
- I docci si riferiscono solo a quelle URL di download ufficiali.

## 9. Perché il mio TP / SL non funziona come previsto?

Scopri di prima:

- La posizione esiste davvero.
- Se sei attualmente in test.
- Se l'ambiente di cambio attuale supporta questo modo TP / SL.
- Il lato e il prezzo del trigger sono ragionevoli.

Nei flussi di lavoro di testnet, le limitazioni del lato scambiano di solito più affidabili dello stato del pulsante UI.

## 10. Dovrei imparare il trading manuale prima o l'automazione prima?

Manuale prima, poi automatizzazione. al minimo, completare questo flusso una volta finito: leggere i bilanci -> Aprire una posizione -> Verifica delle posizioni -> Il T / S -> Chiudere la posizione. solo dopo di che dovresti permettere all'AI di eseguire automaticamente.
