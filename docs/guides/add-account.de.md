# Konten hinzufügen

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/guides/add-account/)

Diese Seite konzentriert sich auf nur eine Sache: wie man ein Konto über den UI verbindet und bestätigt, dass es Balanzen lesen kann, Positionen lesen und einen Verbindungstest durchführen kann.

![Account center](../assets/ui/en/account-modal.png)

## Wo soll dieser Fluss eingehen

1. Öffnen Sie die lokalen UI.
2. Klicken Sie auf `Accounts` Der Button im oberen Rechtenbereich.
3. Im Account Management-Fenster klicken Sie `Add Account`.

Wenn Sie eine Feld-für-Feld-Erklärung der Tasten und Form in diesem Fenster möchten, lesen Sie [Kontozentrum](account-center.md) Erstens

Wenn dies Ihr erstes Test ist, reicht es nur ein Testnet-Konto hinzuzufügen.

## Unterstützte Austausch und Felddifferenzen

| Börse | Anforderung `passphrase` | Notizen |
| --- | --- | --- |
| OKX | Ja | Es ist am besten, die Verbindlichkeit in simulierten Handels zu validieren |
| Binance | Nein | Spot-Testnet und Futures-Testnet sind separate Systeme |
| Bybit | Nein | Demo / Testnet unterstützt |
| Bitget | Ja | Die UTA-Konto ist derzeit am besten geeignet |
| Gate.io | Nein | Spot und Swap-Werte können so verhalten, als ob sie einen Pool teilen |

## Empfehlungen vor der Erstellung von API-Schlüssen

- Erlauben Sie keine Rücktritt.
- Erlaubt nur die erforderlichen Mindestverträge.
- Vorzugsweise Testnet oder Demo-Umgebungen für die erste Verbindung.
- Wenn ein Austausch verschiedene Testkreditials für Spot und Swap verwendet, mischen Sie sie nicht.

## Ein Konto in der UI hinzufügen

Empfohlene Fluss:

1. Gehen Sie ins lokale UI.
2. Klicken `Accounts` auf dem Gipfel.
3. Klicken `Add Account` In der Modal.
4. Wählen Sie den Austausch aus.
5. Fill in `API Key` und `Secret Key`.
6. Für `OKX` oder `Bitget`Auch infüllen `Passphrase`.
7. Wählen Sie, ob das Konto live oder testnet ist.
8. Nach der Einsparung führen Sie zuerst einen Verbindungstest durch.

## Was Sie sofort nach dem Hinzufügen überprüfen können

Stellen Sie keine Bestellung sofort nach dem Einsparen. prüfen Sie diese drei Dinge zuerst:

1. Ob das Konto-Label richtig Live oder Testnet zeigt.
2. Ob die Balance-Seite Daten lesen kann.
3. Ob Positionen, Bestellgeschichte oder Positiongeschichte Daten zurückgeben können.

Wenn alle drei normal sind, gehen Sie auf manuelle Handels.

## Batch-Test alle Konten

Das Kontofenster bietet eine `Test All` Handeln, die in diesen Situationen nützlich sind:

- Sie haben nur Konten aus mehreren Austauschs eingeführt.
- Sie sind nicht sicher, welche lebend und welche Testnet.
- Sie haben einen API-Schlüssel aktualisiert und möchten alles zusammen überprüfen.

Bevor Sie einen Test durchführen, stellen Sie sicher, dass die API-Erlaubnisse dieser Konten selbst korrekt sind.

## Wie man über Testnet versus Live denkt

Nach den aktuellen Projektverträgen:

- Konten als `testnet` Zuerst sollte es für die Validierung und Praxis verwendet werden.
- Konten als `live` Sie sollten nur verwendet werden, nachdem Sie bereits den Workflow bestätigt haben.

!!! warning "Do not assume one credential set covers every environment"
    Einige tauschen Spots-Testnet, Swap-Testnet und Live API-Zugang in separate Akkreditierungssysteme aus. Jedes Mal, wenn eine Leseplips ein Erlaubnisfehler berichtet, prüfen Sie, ob die Umgebung und der Schlüssel tatsächlich passen, bevor das Produkt falsch ist.

## Checklist nach dem Hinzufügen eines Kontos

Nach dem Aufbau eines Kontos müssen Sie mindestens diese drei Überprüfungen ausführen:

1. Lesen Sie die Balance.
2. Lesen Sie Positionen.
3. Lesen Sie die Order- oder Positionshistorie.

Sobald alle drei erfolgreich sind, werden sie weiter [Handbuchhandel](manual-trading.md).

Wenn Sie später einen geschriebenen Zugriff auf gespeicherte Konten benötigen, gehen Sie [API Appendix (Vorstehende)](../reference/api.md).
