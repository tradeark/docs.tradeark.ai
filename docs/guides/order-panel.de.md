# Ordermaske

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/guides/order-panel/)

Das richtige Bestellplatt ist das Gebiet im gesamten UI, wo Sie am sorgfältigsten arbeiten müssen. Es ist für die tatsächliche Bestellung und hält auch die Reinigungs-Tools.

![Right order panel](../assets/ui/en/order-panel.png)

## Was dieses Panel enthält

- Ein Konto-Selector mit Multi-Account Support.
- `Open / Close` Schwankungen
- `Long / Short` Schalten oder kaufen/verkaufen in Spot-Modus.
- `Market / Limit / Trigger` Ordnungstyp wechseln.
- Preis, Auslöserpreis, Menge, Laufzeit und Margin-Modus.
- A `TP / SL` Traggeln
- Die Bestellung unterschreibt.
- Ein Update-Datenknapp
- Bottom batch-tools, wie ein-click-schließen und ein-click-annulieren für offene bestellungen.

## Empfohlene erste Gebrauchsanordnung

1. Zuerst bestätigen Sie, dass der Börse, der Markt-Typ und das Symbol korrekt sind.
2. Wählen Sie hier einen Testnet-Konto aus.
3. Wählen Sie, ob Sie `opening` oder `closing`.
4. Wählen Sie die Richtung.
5. Wählen Sie die Bestellung.
6. Geben Sie die Menge ein und setzen Sie dann nur das Lauf- und Marginmodus fest, wenn es nötig ist.
7. ermöglicht `TP / SL` wenn Schutz erforderlich ist.
8. Nach der Einreichung, überprüfen Sie sofort das Ergebnis aus den unteren Positionen, Bestellungen und Geschichte-Tab.

## Die einfachsten Fehler in diesem Bereich

- Vergessen Sie, die derzeit ausgewählten Kontochippen zu überprüfen.
- Umkehr `Open` und `Close`.
- Umkehr `Long` und `Short`.
- Versuchen Sie, einen Auftragsarten zu verwenden, der nicht dem aktuellen Markttyp passt.
- Nicht zu verstehen, dass die Menge derzeit in Basis-Vermögensvermögen eingegeben wird.

## Wann die Batch-Tools verwenden

- Wenn Sie das Risiko über mehrere Konten gleichzeitig reinigen.
- Wenn Sie alle aktuellen Positionen schnell schließen müssen.
- Wenn Sie alle derzeit offenen Bestellungen in einem Pass abgeben müssen.

!!! warning "Batch tools usually have a wider blast radius"
    Überprüfen Sie immer die derzeit ausgewählten Konten, bevor Sie sie ausführen. Fehler hier haben in der Regel einen größeren Einfluss als Fehler auf einer einzigen Bestellung.

Weiter geht es mit [Position Tab](positions-tab.md), [Öffnen Tab](open-orders-tab.md)und [Handbuchhandel](manual-trading.md).
