# KI-Schnellorder

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/guides/ai-quick-order/)

Dieses Modal ist die Bestätigungsklasse zwischen der AI-Ergebniskarte und einer echten Bestellung. Sein Wert ist nicht, um den Urteil für Sie zu verlieren, sondern um die Richtung und Preisreferenzen zu vorfüllen, die AI bereits ergeben hat, so dass Sie nicht alles wieder schreiben müssen.

![AI quick order modal](../assets/ui/en/ai-quick-order-modal.png)

## Wo diese Modale herkommt

Wenn Sie eine Karte erhalten [Bottom-Right Analyse](ai-chart-analysis.md)Klicken `Quick Long` oder `Quick Short` Im Untergrund öffnet sich diese Modal.

- Wenn die AI bösartig ist, dann sind die Modale `Long`.
- Wenn die AI vernünftig ist, werden die Modale `Short`.
- Wenn Sie sich mit der AI-Richtung nicht einverstanden sind, können Sie sie immer noch manuell an der Spitze des Modals wechseln.

## Welche Werte werden automatisch gefüllt

Dieses Modal versucht, diese Werte zuerst für Sie zu füllen:

- Der aktuelle `symbol` und Austausch.
- Die Richtung, die von AI ausgeführt wird.
- Der aktuelle Default-Liverage
- TP / SL Referenzpreise, die aus Unterstützung und Widerstand stammen.
- Die Konten, die derzeit ausgewählt werden; wenn keine vorher ausgewählt wurden, wird ein verfügbare Konto für Sie ausgewählt.

In der aktuellen Umsetzung, wenn Sie die Seite aus `Short` zurück zu `Long`, die TP / SL Werte werden entsprechend neu berechnet. Es ist nicht nur eine Farbänderung auf dem Button.

## Welche Werte müssen Sie sich noch bestätigen

Das einfachste, was man verstanden kann, ist dies: `Quantity` nicht automatisch gefüllt werden.

Bevor Sie sich vorlegen, müssen Sie mindestens diese Artikel selbst bestätigen:

- Welche Menge sollte man tatsächlich verwenden.
- Ob nur die Konten, die Sie wollen, noch ausgewählt sind.
- Ob die Laufzeit den aktuellen Markt und die Rechnungsrechte entspricht.
- Ob die TP / SL-Referenzen Ihren eigenen Risikogrenz entsprechen.

Wenn Sie mehrere Konten gleichzeitig auswählen, bedeutet der Bestätigungsknopf nicht „nur eine Bestellung“ .

## Was genau passiert, wenn Sie bestätigen

Nach dem Klicken auf den Bestätigungsknapp am unten funktioniert das System in dieser Reihenfolge:

1. Es stellt eine Marktöffnung für jeden ausgewählten Konto ein.
2. Für Konten, in denen der Öffnung erfolgreich war, wartet er kurz und sendet dann TP / SL in einem separaten Schritt.
3. Es vereint den Erfolg und das Ergebnis des Scheiterns zurück in die aktuelle Modal.

Dies führt zu einem wichtigen Tatsachen: `open order succeeded` und `TP / SL succeeded` Es ist nicht die gleiche Atomaktion.

Wenn ein Konto erfolgreich geöffnet wird, aber der spätere Schritt TP / SL fehlt, wird das Modal deutlich einen teilweisen Erfolg melden anstatt den gesamten Prozess sauber abzuschließen.

## Was Sie während der Unterbringung sehen werden

Sobald die Unterbringung beginnt, wird ein Real-Time-Logpanel auf der rechten Seite des Modals erweitert. Es ist nützlich, genau zu identifizieren, wo der Prozess festgelegt ist:

- Welcher Konto sendet derzeit eine offene Bestellung.
- Welcher Konto hat sich bereits erfolgreich eröffnet.
- Wo TP/SL erfolgreich ist oder nicht.
- Ob das Endergebnis vollkommen Erfolg, teilweise Erfolg oder totaler Scheitern war.

Wenn alles erfolgreich ist, schaltet sich der UI automatisch auf die [Position Tab](positions-tab.md) Wenn es einen teilweisen Fehler gibt, bleibt der Modal offen, so dass Sie den Log weiterlesen und die Eingabe anpassen können.

## Empfohlene erste Nutzung

1. Bewahren Sie erst einmal ein Testnet-Konto.
2. Geben Sie eine sehr kleine Menge manuell ein und bestätigen Sie, dass Sie die Einheit oder die Seite nicht missverständlich haben.
3. Behandeln Sie nicht AI-Gebene TP / SL als obligatorische Werte. Prüfen Sie sie zuerst gegen die Karte.
4. Nach dem Abschluss des Verhandlungen ist sofort ein [Position Tab](positions-tab.md) und [Geschichte Tab](order-history-tab.md).

!!! warning "This is not no-confirmation trading"
    Die AI-Schnellbestellmodal macht die Formularfüllung schneller. Es beseitigt nicht die Notwendigkeit, die Menge, Rechnungswahl und Risiko-Annahmen selbst zu bestätigen.

Weiter geht es mit [Richtige Ordnung Panel](order-panel.md) oder [Ein-Click Auto-Handel](auto-trade-launcher.md).
