# Installation

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/getting-started/installation/)

In diesem Kapitel wird erläutert, wie man installiert TradeArk auf Ihrem lokalen Computer oder Server und wie Sie bestätigen, dass das Paket, die Startmethode und die Zugriffs-URL dem aktuellen Produktverhalten entspricht.

Wenn Sie einen Ort wählen möchten, um den aktuellen Windows ZIP ist macOS DMG oder installieren Sie das Script zuerst, öffnen Sie die [Offizielle Website Download](https://tradeark.ai/#install).

## Bevor Sie installieren

- Bereiten Sie Testnet oder Papier-Handelsverzeichnisse zuerst vor. Beginnen Sie nicht mit einem Live-Konto am Tag ein.
- Wenn Sie auf Windows, die einfachste Option ist das aktuelle Portable ZIP-Paket.
- Wenn Sie auf Linux oder macOSDie einfachste Option ist das One-Line Installer-Script.

## Plattforminstallation Methoden

=== "Windows"

    Der derzeit empfohlene Paket ist [tradeark_windows_portableZip](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip).

    Schritt zu Fuß:

    1. Download und Extract [tradeark_windows_portableZip](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip).
    2. Öffnen Sie die extrahierte Folie.
    3. Rennen `Start TradeArk.cmd`.
    4. Das Programm wird versuchen, zu beginnen `TradeArk.exe` im Hintergrund und öffnen Sie dann den lokalen Browser-UI.

    Standardzugriff URL:

    ```text
    http://127.0.0.1:38182/
    ```

    Wenn Sie einen Script-basierten Installation bevorzugen `%LOCALAPPDATA%`, verwenden Sie :

    ```powershell
    Invoke-WebRequest -Uri https://tradeark.ai/install.ps1 -OutFile install.ps1
    powershell -ExecutionPolicy Bypass -File .\install.ps1 -Yes
    ```

    Die Windows Das Portable-Paket funktioniert derzeit im Benutzerraum, erfordert keine Administratorvorteile und erstellt nicht automatisch einen Systemstandort.

=== "macOS"

    Die aktuellen Primärversorgungsartikel sind in der Regel:

    ```text
    tradeark-macos-arm64.dmg
    tradeark-macos-amd64.dmg
    ```

    Wählen Sie die Matching macOS Download von The [Offizielle Website Download](https://tradeark.ai/#install).

    Für Desktop-Nutzer ist der empfohlene Fluss:

    1. Download die `.dmg` Das entspricht Ihrer CPU-Architektur.
    2. Drücken Sie die App `/Applications`.
    3. Öffnen Sie das Browser-UI von der Menübar-Ikon nach dem ersten Start.
    4. Verwenden Sie Menüaktivitäten wie Service-Restart oder Serviceinstallation, wenn nötig.

    Wenn Sie eine Befehllinie oder unerwartete Installation benötigen:

    ```bash
    curl -fsSL https://tradeark.ai/install.sh | bash -s -- --non-interactive --skip-credentials --install-service
    ```

=== "Linux"

    Der aktuelle Empfehlung Linux Die Methode ist der One-Line Installer:

    Sie können auch von der [Offizielle Website Download](https://tradeark.ai/#install) Verwenden Sie dort den gleichen Eintritt.

    ```bash
    curl -fsSL https://tradeark.ai/install.sh | bash -s -- --non-interactive --skip-credentials --install-service
    ```

    Der Installator wird versuchen,

    1. Laden Sie die korrekte Ausführbar für die aktuelle Architektur herunter.
    2. Installieren Sie es in ein System oder Benutzer-Dokument.
    3. Konfigurieren Sie den lokalen Service.
    4. Lassen Sie den Service automatisch in der aktuellen Benutzerumgebung starten.

    Nach der Installation ist die lokale Zugriffs-URL noch:

    ```text
    http://127.0.0.1:38182/
    ```

## Das erste, was man nach der Installation tun soll

Stellen Sie keine Bestellung sofort nach der Installation. Beginnen Sie mit diesen Überprüfungen:

1. Öffnen `http://127.0.0.1:38182/` Stellen Sie sicher, dass die Seite laden wird.
2. Anruf `GET /health` bestätigen, dass der Service online ist.
3. Verwenden Sie nur Testnet-Konto, um eine Balance zu lesen und eine Position zu lesen.
4. Dann weiter mit [Erster Start](first-run.md) und [Kontos hinzufügen](../guides/add-account.md).
