# Primo avvio

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/getting-started/first-run/)

L'obiettivo di questo capitolo non è quello di effettuare un ordine immediatamente. è confermare che il servizio locale, la pagina, l'API, le account e la connettività testnet tutti funzionano prima.

## 1. Controlla la salute

=== "PowerShell"

    ```powershell
    Invoke-WebRequest http://127.0.0.1:38182/health -UseBasicParsing
    ```

=== "Bash"

    ```bash
    curl -fsS http://127.0.0.1:38182/health
    ```

Il risultato atteso è JSON Questo include `status: ok`.

## 2. Aprire il locale

Apri questo URL in un browser:

```text
http://127.0.0.1:38182/
```

In base al progetto, la strada `/` È il punto di partenza principale per l'UI commerciale locale. `/health` utilizzato per verificare la disponibilità del servizio.

## 3. Scopri quale modalità di ritorno stai utilizzando

I due modi comuni sono:

- Windows Il pacchetto portatile: iniziato con `Start TradeArk.cmd`.
- Implementazione basata su installazione: gestita tramite comandi di servizio locali.

## 4. Fai una prima verifica solo di lettura

Prima di fare trading, verifica tre categorie di dati leggendo prima:

1. Si possono leggere i bilanci.
2. Posizioni possono essere lette.
3. Se la storia di ordine o la storia della posizione può essere restituita.

La ragione è semplice: se le autorizzazioni del conto, le impostazioni di testnet, il tipo di scambio o la formattazione dei simboli sono sbagliate, leggere API solitamente esprime il problema prima della postazione dell'ordine.

## 5. Rete per l’accesso a distanza

Se si desidera accedere all'UI da un altro dispositivo:

- Attivo LinuxPermette il porto `38182`.
- Su server cloud, controllare sia il gruppo di sicurezza che il firewall del sistema.
- Attivo Windows desktop, l'accesso al browser locale è ancora la scelta predefinita e più semplice.

URL di accesso remote:

```text
http://<server-ip>:38182/
```

## 6. Comandi di servizio

In installazioni basate su installatori, i comandi comuni sono di solito:

```bash
tradeark service status
tradeark service restart
tradeark service uninstall
```

Se il comando non è in patch, Linux e macOS Gli utenti potrebbero chiamare l’esecutabile direttamente dal directory di installazione sotto il loro ambiente utente.

## 7. La sequenza raccomandata

!!! tip "Safe order of operations"
    1. conferma che `/health` Il lavoro.
    2. Poi si apre l’Ue.
    3. Aggiungi un account testnet prima.
    4. Verificare solo le API prima.
    5. In seguito, si pone un minimo di test.
    6. Solo cambiare a live trading dopo.

SuccessivoContinua con [Aggiungi conti](../guides/add-account.md).
