# Installazione

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/getting-started/installation/)

Questo capitolo spiega come installare TradeArk sul tuo computer o server locale, e come confermare che il pacchetto, metodo di avvio e URL di accesso corrispondono al comportamento del prodotto attuale.

Se vuoi scegliere il posto attuale Windows Il ZIP macOS DMG, o installare il script prima, aprire la [Sito ufficiale download](https://tradeark.ai/#install).

## Prima di installare

- Prepara le credenziali di testnet o carta. non iniziare con un account dal vivo il giorno uno.
- Se sei in WindowsLa scelta più semplice è il pacchetto ZIP portatile.
- Se sei in Linux o macOSLa scelta più semplice è il script di installazione a linea.

## Metodi di installazione

=== "Windows"

    Il pacchetto attualmente raccomandato è [tradeark_windows_portableIl ZIP](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip).

    Il passo:

    1. Scarica e extrai [tradeark_windows_portableIl ZIP](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip).
    2. Apri il cartellone estratto.
    3. Correndo `Start TradeArk.cmd`.
    4. Il programma cercherà di iniziare `TradeArk.exe` in background e poi aprire il browser locale.

    URL di accesso:

    ```text
    http://127.0.0.1:38182/
    ```

    Se preferisci un script basato su `%LOCALAPPDATA%`Utilizzare il:

    ```powershell
    Invoke-WebRequest -Uri https://tradeark.ai/install.ps1 -OutFile install.ps1
    powershell -ExecutionPolicy Bypass -File .\install.ps1 -Yes
    ```

    Il Windows Il pacchetto portatile funziona attualmente nello spazio utente, non richiede privilegi di amministratore e non crea automaticamente un'ingresso auto-start a livello di sistema.

=== "macOS"

    I principali articoli di rilascio sono di solito:

    ```text
    tradeark-macos-arm64.dmg
    tradeark-macos-amd64.dmg
    ```

    Scegli il matching macOS Scarica da [Sito ufficiale download](https://tradeark.ai/#install).

    Per gli utenti desktop, il flusso raccomandato è:

    1. Scarica il `.dmg` Questo corrisponde alla tua architettura di CPU.
    2. Rimuovere l’app `/Applications`.
    3. Apri l'UI del browser dall'icona della barra di menu dopo il primo lancio.
    4. Utilizzare azioni di menu come il ripristino del servizio o l'installazione del servizio quando necessario.

    Se hai bisogno di un comando o installazione inattesa:

    ```bash
    curl -fsSL https://tradeark.ai/install.sh | bash -s -- --non-interactive --skip-credentials --install-service
    ```

=== "Linux"

    Il presente raccomandato Linux Il metodo è l'installer unilinea:

    Puoi anche iniziare con la [Sito ufficiale download](https://tradeark.ai/#install) Utilizzare lo stesso impianto di installazione.

    ```bash
    curl -fsSL https://tradeark.ai/install.sh | bash -s -- --non-interactive --skip-credentials --install-service
    ```

    Il proprietario cercherà di:

    1. Scarica il corretto eseguibile per l'architettura attuale.
    2. Installare in un sistema o nella directory utente.
    3. Configurare il servizio locale.
    4. Fai avviare il servizio automaticamente nell'ambiente utente attuale.

    Dopo l'installazione, l'URL di accesso locale è ancora:

    ```text
    http://127.0.0.1:38182/
    ```

## La prima cosa da fare dopo l’installazione

Non effettuare un ordine immediatamente dopo l'installazione. inizia con questi controlli:

1. aperto `http://127.0.0.1:38182/` Assicurati che la pagina si carica.
2. Chiamate `GET /health` Per confermare che il servizio è online.
3. Utilizzare solo le account di testnet per verificare una lettura e una posizione.
4. Poi proseguire con [Primo avvio](first-run.md) e [Aggiungi conti](../guides/add-account.md).
