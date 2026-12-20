# KI-Analyse

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/guides/ai-chart-analysis/)

Diese Buttongruppe ist die schnellste Analyse-Eintragspunkt innerhalb des Charts. Es ist für den Workflow "siehe zuerst das aktuelle Symbol, dann sofort ein Modell für eine technische Beurteilung", anstatt durch den Top-Settings Dialog zu wenden.

## Wie sieht die Einführung aus

![Bottom-right AI menu](../assets/ui/en/ai-fab-panel.png)

Diese Eintrittsklasse hat drei Verwendungslagen:

- Klicken Sie auf eine einzige Modellkarte, um das aktuelle Symbol mit nur einem Modell zu analysieren.
- Klicken `Analyze with All Models` Mehrere Modelle auf demselben Markt zu vergleichen.
- Klicken `One-Click Auto Trade` Einführung des automatischen Laufwerks direkt.

!!! tip "Two trigger styles"
    Die kleine rechts `AI` Die Standardanalyse kann direkt ausgelöst werden. Über sie hinaus breitet das volle Menü, was besser ist, wenn Sie ein Modell ausdrücklich oder eine automatisierte Öffnung wählen möchten.

## Was passiert nach der Analyse

![AI analysis in progress](../assets/ui/en/ai-analysis-loading-glm-5-1.png)

Nach der Analyse wird das Grafikgebiet in einen Wartestand eingegeben.

- Der unterre AI-Button wechseln in einen Ladestand.
- Ein Scannen-Stil visuelle Übersicht auf dem Chart.
- Das aktuelle Symbol und das Zeitframe bleiben unverändert, und das Ergebnis wird wieder auf die aktuellen Karte hinzugefügt, wenn es zurückkehrt.

Dieses Schritt kann einige Sekunden oder viel länger dauern, je nach Modellanbieter, Netzwerkbedingungen und aktuelle Quelle. nicht mehr Modelle während der Ladung klicken, oder es wird schwierig zu sagen, welche Anfrage das endgültige Ergebnis erzeugt hat.

## Wie man die Ergebnissekarte liest

![AI analysis result card](../assets/ui/en/ai-analysis-result-card.png)

Nach der Analyse erscheint eine Ergebniskarte auf der linken Seite des Charts.

- `Primary model`Welches Modell wurde für die endgültige Produktion verwendet.
- `Bullish / Bearish / Neutral`Die Richtungsurteilung von AI.
- `Strength`Eine numerische Beziehung, wie stark diese Sicht ist.
- `Pattern`: eine strukturelle Etikette wie Kontinuierung, Rückkehr oder Konsolidierung.
- `Summary`: eine komprimierte menschlich lesbare Schlussfolgerung auf der Grundlage von Multi-Time Frame und Indikator Kontext.
- `Support / Resistance`Die wichtigsten Preisspannen sind dann noch zu sehen.

## Was der unteren Button auf der Karte bedeutet

Die `Quick Long` oder `Quick Short` Der Button am unteren Ende der Ergebnisschart verlässt die Bestätigung nicht und sendet eine Bestellung sofort.

Er öffnet die [Quick Order Modal](ai-quick-order.md) und Pre-Fills:

- Die von AI vorgeschlagene Richtung
- Der aktuelle Default-Liverage
- TP / SL Referenzwerte, die aus Unterstützung und Widerstand ergeben
- Die derzeit ausgewählten Konten oder ein Standardkonto, wenn keine vorher ausgewählt wurde

Ein wichtiger Detail bleibt: `Quantity` nicht automatisch gefüllt. Sie müssen immer noch überprüfen und es selbst einführen.

Mit anderen Worten, ist dieser Schritt näher an "Nutzung von AI-Ausgang um das Formular schneller zu füllen". Ob die Bestellung tatsächlich eingereicht wird, wird noch innerhalb der Ordermodal entschieden.

## Eine sichere Verwendung

1. Bestätigen Sie, dass der Wechsel, der Markttyp, das Symbol und die Zeitframe korrekt sind.
2. Führen Sie zuerst ein Modell, an das Sie vertrauen, und sehen Sie, ob die Richtung und Zusammenfassung sinnvoll ist.
3. Dann entscheiden Sie, ob Sie klicken `Analyze with All Models` Für die Cross-Check
4. Nur wenn das Ergebnis weitgehend mit Ihrem eigenen Chartles entspricht, sollten Sie auf den schnellen Bestell- oder Auto-Trading-Stream gehen.

## Wenn Sie es nicht direkt folgen sollten

- Sie haben nicht bestätigt, ob das aktuelle Konto ein Testnet-Konto ist.
- Sie haben noch keine normale manuelle Bestellung erfolgreich abgeschlossen.
- Sie haben nur die AI-Konklusion betrachtet und die Chartstruktur und die Untergeschichte nicht überprüft.

Weiter geht’s [Quick Order Modal](ai-quick-order.md), [Ein-Click Auto-Handel](auto-trade-launcher.md)oder [Handbuchhandel](manual-trading.md).
