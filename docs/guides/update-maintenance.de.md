# Updates und Wartung

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/guides/update-maintenance/)

Dieses Kapitel ist für Benutzer, die bereits TradeArk Es konzentriert sich auf drei praktische Fragen:

1. Wie kann man bestätigen, dass der Service noch lebt
2. Wie man es neu starten oder wiederherstellen kann
3. Wie man auf eine neue Version aktualisiert

Wenn Sie den aktuellen öffentlichen Download erneut finden müssen, öffnen Sie [Offizielle Website Download](https://tradeark.ai/#install).

## Was Sie zuerst in der täglichen Wartung überprüfen sollten

Das Endpunkt der Gesundheit ist immer die erste Überprüfung:

```bash
curl -fsS http://127.0.0.1:38182/health
```

Wenn diese Prüfung nicht funktioniert, beginnen Sie nicht mit Seitenknoten. Bestätigen Sie den Prozess, Service und Port zuerst.

## Gemeinsame Wartungsmaßnahmen

### Check Service Status

```bash
tradeark service status
```

### Wieder starten Sie den Service

```bash
tradeark service restart
```

### Deinstallieren der Dienst

```bash
tradeark service uninstall
```

Wenn Sie nicht den Service-Modus verwenden und stattdessen das Programm direkt im Vorfeld ausführen, bedeutet die Wartung in der Regel:

1. Stoppen Sie den alten Prozess
2. Start das Programm wieder
3. Überprüfen `/health` Wieder einmal

## Windows Aktualisierung Methode

Die derzeitige Primär Windows Der Release-Artifakt ist [tradeark_windows_portableZip](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip).

Die PowerShell Installation Helper im aktuellen Projekt wird:

1. Download der neuesten ZIP
2. Siehe das Zieldirektor
3. Überarbeiten Sie bestehende Dateien mit `-Force`

So ist die sicherste Windows Die Aktualisierung ist eine dieser:

### Methode 1: Laden Sie die neuesten ZIP erneut herunter und übersetzen Sie das alte Katalog

Schritt zu Fuß:

1. Stoppen Sie den derzeitigen `TradeArk.exe`
2. Download der neuen [tradeark_windows_portableZip](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip)
3. Entfernen und übersetzen Sie das alte Direktorat
4. Rennen `Start TradeArk.cmd` wiederum

### Methode 2: Laden Sie das Installationshilfer-Script erneut aus

```powershell
Invoke-WebRequest -Uri https://tradeark.ai/install.ps1 -OutFile install.ps1
powershell -ExecutionPolicy Bypass -File .\install.ps1 -Yes
```

Wenn Sie nur den Portable-Prozess stoppen möchten, können Sie:

```text
Stop TradeArk.cmd
```

## Linux / macOS Aktualisierung Methode

Das Installationsskripte neu herunterladen oder ersetzt das Zielbinär, so dass der direktere Aktualisierungsfluss in der Regel das Installer-Script wieder ausführen. [Offizielle Website Download](https://tradeark.ai/#install):

```bash
curl -fsSL https://tradeark.ai/install.sh | bash -s -- --non-interactive --skip-credentials --install-service
```

Nach diesem, bestätigt:

```bash
tradeark service status
curl -fsS http://127.0.0.1:38182/health
```

## Was nach jeder Aktualisierung zu überprüfen ist

Nach jeder Aktualisierung tun Sie mindestens diese 5 Überprüfungen:

1. ob `/health` noch arbeitet
2. Ob die UI öffnet
3. Ist die Rechnungsliste noch vorhanden
4. Ob Balanzen und Positionen noch gelesen werden können
5. Kann das Testnet eine Mindestbestellung und eine Reinigung vollbringen

## Gemeinsame Wartestrategien

### Normale Nutzer

- Windows: Überschreiben mit dem neuesten ZIP
- Linux / macOS: Wiederherstellen des Installationsskripts
- Nach einer Aktualisierung priorisieren Sie erst einmal die Validation
