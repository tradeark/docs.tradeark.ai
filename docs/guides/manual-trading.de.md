# Manueller Handel

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/guides/manual-trading/)

Die lokalen TradeArk UI ist gut für zwei Dinge geeignet:

1. Zeichnungen, Konten, Positionen, Bestellungen und historische Aufzeichnungen aus einem einzigen Schnittstellen anzeigen.
2. Beendigung manueller Bestellplattform, TP / SL Setup und Batch-Reinigung Aktionen auf der gleichen Seite.

Wenn Sie noch nicht mit der Layout vertraut sind, lesen [UI Überblick](ui-tour.md) Erstens

## Die Bereiche, die am besten verstehen

- Chart und Marktbereich: für den aktuellen Symbol, Zeitframe und Preiskontext verwendet. [Chart und Timeframe Tools](chart-workspace.md).
- Konto und Vermögensgebiet: für verbundene Konten, Balanzen und Status verwendet. [Vermögenswerte Tab](assets-tab.md) und [Kontozentrum](account-center.md).
- Positionen und Bestellflächen: für aktuelle Positionen, offene Bestellungen, TP / SL und Geschichte verwendet. [Position Tab](positions-tab.md), [Öffnen Tab](open-orders-tab.md), [Geschichte Tab](order-history-tab.md)und [Position Geschichte Tab](position-history-tab.md).
- Order-Eintrag: für manuelle Bestellungen, Laufzeit, Margin-Modus und Auslöser-Bestellungen verwendet. [Richtige Ordnung Panel](order-panel.md).

## Grundfunktionen des richtigen Ordensgebiets

Das ordnungsgemäße Bereich ist das Hauptkampffeld für manuelle Handel. Die häufigsten Funktionen sind:

- Wählen Sie eine oder mehrere Konten aus.
- Wählen `Open` / `Close`.
- Wählen `Long` / `Short`.
- Wählen `Market` / `Limit` / `Trigger`.
- Einführen Sie die Menge.
- Anpassung von Leviers und Margin Modus.
- ermöglicht `TP / SL`.
- Nach der Durchführung bestätigen Sie das Ergebnis über die unteren Tasten.

## Mindestprüfungen vor manueller Bestellung

!!! tip "Check first, then click"
    1. Ist das aktuelle Konto ein Testnet-Konto?
    2. Der aktuelle Markt ist `spot` oder `swap`?
    3. Ist das Symbol wirklich, das Sie wollen, wie `BTCUSDT`?
    4. Ist die Menge in Münzen eingegeben, anstatt das, was Sie falsch vorstellen, Verträge oder USDT Notionalität ?
    5. Sind die Lauf- und Seitenaktion korrekt?

## Ordnungsarten

| Typ | Typische Verwendung | Notizen |
| --- | --- | --- |
| Marktordnung | unmittelbare Exekutive | Der einfachste Weg, um zu überprüfen, ob der End-to-End-Path funktioniert |
| Limit Ordnung | Ein Bestellung zu einem Zielpreis | Erfordert eine `price` |
| Trigger Befehl | Nach Erreichung des Triggerpreises | Vor allem für die Swap-Arbeitsflüsse und -bedürfnisse `trigger_price` Plus `trigger_direction` |

Der aktuelle UI hat vollständiger Unterstützung für die Auslöserbestellungen auf den dauerhaften Swap-Markten. In der Arbeitsfluss bevorzugt der Markt oder Limit Bestellungen und vertraut den echten Wechselstatus über Annahmen.

## Typische Swap Trading Flow

1. Wählen Sie den Austausch und `swap`.
2. Wählen Sie das Symbol und die Zeitframe aus.
3. Wählen `buy` oder `sell`.
4. Wählen `open` oder `close`.
5. In der aktuellen UI ist die Standard-Einzufuhr Bedeutung Basisvermögen.
6. Setzen Sie die Lauf- und Marginmodus, wenn nötig.
7. Wählen Sie den Markt, die Grenze oder die Auslöser-Bestellung.
8. Konfigurieren Sie TP / SL nach der Öffnung, wenn nötig.

## Wo nach der Exekutive zu überprüfen

Nach der Bestellung, nicht nur überprüfen, ob die Klick erscheint erfolgreich.

- `Positions`Bestätigen Sie, ob eine echte Position erscheint.
- `Open Orders`: bestätigen, ob eine Grenze oder ein Auslöser-Bestellungen tatsächlich angehängt ist.
- `Order History`Bestätigen Sie, ob die Bestellung geschickt und ausgefüllt wurde.
- `Position History`: Bestätigen, wie die Position letztendlich geschlossen wurde.
- `Assets`Bestätigen Sie, ob sich die Balance verändert hat.

## Typische Spot Trading Flow

1. Wählen Sie den Austausch und `spot`.
2. Wählen Sie das Symbol.
3. Einkaufen oder verkaufen Sie die Menge.
4. Verwenden Sie einen Markt oder eine Grenzwert, um den Handel zu beenden.
5. Verwenden Sie die Batch-Schließung oder individuelle Annullierungsmaßnahmen, wenn nötig.

## TP / SL Anwendung Vorschläge

TradeArk Unterstützt die Einstellung von Gewinn und Verlust für Positionen. Der Schlüssel Rat ist:

- Ich habe bestätigt, dass die Position wirklich existiert.
- Dann setzen Sie TP / SL nach langem oder kurzem Richtung.
- Wenn die Wechselberichte Grenzen, unzureichende Positionstärke oder verschiedene Testnet-Fähigkeiten haben, vertrauen Sie den API-Wert über Annahmen.

Innerhalb des UI ist der einfachste Workflow, die Position zuerst zu öffnen und dann den `TP/SL` Die Schaltfläche in der Positiontabelle zum Schutz hinzufügen.

## Widerrufs- und One-Click Cleaning

Die häufigsten Reinigungsaktionen im Handhandels sind in der Regel:

- Abrufen normaler Öffnung.
- Ablehnung von TP / SL.
- Ein-Klick-Schließen der aktuellen Swap-Position oder ein-Klick-Verkauf der aktuellen Spot Holdings.

Die `Batch Tools` Abschnitt am unteren Rand des richtigen Panels kann Ihnen helfen, schnell über mehrere Konten zu reinigen, aber immer die derzeit ausgewählten Konten wieder zu verifizieren, bevor Sie ausführen.

Bevor Sie eine Aktion einführen, bestätigen Sie das aktuelle Konto und geben Sie einen weiteren Zeitraum auf, um auf dem falschen Konto zu operieren.

## Empfohlene erste Handlungsübung

Verwenden Sie Testnet, um eine minimale Sequenz zu erstellen:

1. Lesen Sie die Balance.
2. Eröffnen Sie einen minimalen Marktverkehr.
3. Bestätigen Sie, dass die Position erscheint.
4. Ein TP / SL Paar.
5. Dann führen Sie eine Schließ- oder Reinigungsaktion durch.

Nach dem Abschluss dieser Folge, weiter [AI und Automatisierung](ai-automation.md).

Wenn Sie diese Aktionen später automatisieren möchten, gehen Sie [API Appendix (Vorstehende)](../reference/api.md).
