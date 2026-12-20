# Aggiornamenti e manutenzione

> Traduzione automatica. Verifica il testo inglese prima di operare. [English](https://docs.tradeark.ai/guides/update-maintenance/)

Questo articolo è per gli utenti che hanno già TradeArk Il progetto si concentra su tre questioni pratiche:

1. Come confermare che il servizio è ancora vivo
2. Come ripristinare o ripristinare
3. Come aggiornare una versione più recente

Se hai bisogno di trovare nuovamente l'ingresso pubblico, apri il [Sito ufficiale download](https://tradeark.ai/#install).

## Cosa controllare prima nella manutenzione quotidiana

Il punto finale è sempre il primo controllo:

```bash
curl -fsS http://127.0.0.1:38182/health
```

Se questo check fallisce, non iniziare con i pulsanti di pagina. conferma il processo, servizio e port prima.

## azioni di manutenzione comuni

### Verifica dello stato di servizio

```bash
tradeark service status
```

### Riavviare il servizio

```bash
tradeark service restart
```

### Rimuovere il servizio

```bash
tradeark service uninstall
```

Se non si utilizza il modo di servizio e invece si esegue il programma direttamente nel campo, la manutenzione di solito significa:

1. Smettere il vecchio processo
2. Inizia di nuovo il programma
3. Verifica `/health` Un’altra volta

## Windows Metodo di aggiornamento

Il presente primario Windows Il rilascio di un artefato [tradeark_windows_portableIl ZIP](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip).

Il PowerShell L’assistenza nell’attuale progetto sarà:

1. Scarica il ZIP
2. Inserisci il tuo target directory
3. Ristrutturare i file esistenti con `-Force`

Il più sicuro Windows Il metodo di aggiornamento è uno di questi:

### Metodo 1: Scarica nuovamente l'ultimo ZIP e scrive il vecchio directory

Il passo:

1. Smettere di correre attualmente `TradeArk.exe`
2. Scarica il nuovo [tradeark_windows_portableIl ZIP](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip)
3. Rimuovere e scrivere il vecchio file
4. Correndo `Start TradeArk.cmd` di nuovo

### Metodo 2: Ripristinare l'installazione di script

```powershell
Invoke-WebRequest -Uri https://tradeark.ai/install.ps1 -OutFile install.ps1
powershell -ExecutionPolicy Bypass -File .\install.ps1 -Yes
```

Se vuoi solo fermare il processo portatile, puoi eseguire:

```text
Stop TradeArk.cmd
```

## Linux / macOS Metodo di aggiornamento

Il script di installazione ricarica o sostituisce il target binario, quindi il flusso di aggiornamento più diretto è solitamente per eseguire nuovamente lo script dell'installer. [Sito ufficiale download](https://tradeark.ai/#install):

```bash
curl -fsSL https://tradeark.ai/install.sh | bash -s -- --non-interactive --skip-credentials --install-service
```

Dopo di che, conferma:

```bash
tradeark service status
curl -fsS http://127.0.0.1:38182/health
```

## Cosa controllare dopo ogni aggiornamento

Dopo ogni aggiornamento, fare almeno questi 5 controlli:

1. Se `/health` ancora funzionano
2. Se l’Ue si apre
3. Se la lista dei conti è ancora presente
4. Se i bilanci e le posizioni possono ancora essere letti
5. Se il testnet può completare un minimo di ordine e una azione di pulizia

## Strategie di manutenzione comuni

### Utente normale

- Windows- Scrivi con il ZIP più recente
- Linux / macOSRistrutturare il script
- Dopo un aggiornamento, priorizzare la validazione leggendo solo
