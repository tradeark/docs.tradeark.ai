# Erster Start

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/getting-started/first-run/)

Das Ziel dieses Kapitels ist es, nicht sofort eine Bestellung zu stellen. Es ist, dass die lokale Dienstleistung, Seite, API, Konten und Testnet-Verbindung zunächst funktioniert.

## 1. Überprüfen Sie Gesundheit

=== "PowerShell"

    ```powershell
    Invoke-WebRequest http://127.0.0.1:38182/health -UseBasicParsing
    ```

=== "Bash"

    ```bash
    curl -fsS http://127.0.0.1:38182/health
    ```

Das erwartete Ergebnis ist JSON Das umfasst `status: ok`.

## 2. Öffnen Sie die lokalen UI

Öffnen Sie diese URL in einem Browser:

```text
http://127.0.0.1:38182/
```

Unter dem aktuellen Projektverhalten, der Wurzelweg `/` ist der wichtigste Eintrittspunkt des lokalen Handels. `/health` Sie werden für Service-Zugangskontrolle verwendet.

## 3. Überprüfen Sie, welchen Runtime-Modus Sie verwenden

Die beiden gemeinsamen Modalitäten sind:

- Windows Portfolio: Beginn mit `Start TradeArk.cmd`.
- Installationsbasierte Verwendung: Verwaltet durch lokale Servicekommandos.

## 4. Erste Lesungskontrolle

Bevor Sie Handel, überprüfen Sie drei Kategorien von Lesen-Only Daten zuerst:

1. Ob die Balance gelesen werden kann.
2. Ob die Positionen gelesen werden können.
3. Ob die Bestellgeschichte oder die Positiongeschichte zurückgegeben werden kann.

Der Grund ist einfach: Wenn die Konto-Erlaubnisse, Testnet-Einstellungen, Wechseltyp oder Symbolformate falsch sind, lesen Sie APIs in der Regel das Problem früher als die Bestellung.

## 5. Verwalten Sie Netzwerke für Remote Access

Wenn Sie den UI von einem anderen Gerät zugreifen möchten:

- Ein LinuxErlauben Sie Port `38182`.
- Auf Cloud-Servers überprüfen Sie sowohl die Sicherheitskonzern als auch die Systemfeuerweile.
- Ein Windows Desktop, lokaler Browser-Zugang ist immer noch die Standard- und einfachere Wahl.

Beispiel für den Fernzugang URL:

```text
http://<server-ip>:38182/
```

## 6. Gemeinsame Servicekommandos

In Installations-basierten Einrichtungen sind die allgemeinen Befehlsätze in der Regel:

```bash
tradeark service status
tradeark service restart
tradeark service uninstall
```

Wenn die Befehl nicht in der Path ist, Linux und macOS Benutzer müssen möglicherweise direkt aus dem Installationsdirektor unter ihrem Nutzerumfeld anrufen.

## 7. Empfohlene erste Runde

!!! tip "Safe order of operations"
    1. Bestätigen Sie das `/health` Arbeiten .
    2. Dann öffnen Sie die UI.
    3. Zuerst ein Testnet-Konto hinzufügen.
    4. Prüfen Sie erst APIs.
    5. Dann eine Mindestprüfung.
    6. Schalten Sie sich nur zum Live-Handel nach.

Weiter geht es mit [Kontos hinzufügen](../guides/add-account.md).
