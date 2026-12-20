# Autohandel starten

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/guides/auto-trade-launcher/)

`One-Click Auto Trade` ist der schnelle Start-In der unteren rechten AI-Menü des Charts. Es ist nicht “eine Marktbestellung für mich jetzt”. Es ist “Erstellen und starten automatische Aufgaben schnell für das aktuelle Symbol, die aktuellen Zeitframe, und die Konten Sie ausgewählt“.

## Wie sieht der Start-Dialog aus

![One-click auto trade launch dialog](../assets/ui/en/auto-trade-launcher.png)

Dieser Dialog legt die häufigsten Startparameter auf einem Bildschirm ein:

- Rechnung Selektion
- Gesamtkapital
- Leviere
- Margin Mode
- Die Überwachungsregel
- Analyse der Zeit
- Symbolfilterung und Multi-Symboler Auswahl
- Prozentsatz der Kapitalverteilung pro Symbol

Die Linie oben, wie `BYBIT / NOTUSDT / 1h`Das bedeutet, dass der Lansator den Austausch, das Symbol und die Zeitplatte erzeugt, die Ihr Chart derzeit zeigt.

## Wie sieht Multi-Symbol aus

![Multi-symbol auto trade setup](../assets/ui/en/auto-trade-launcher-multi-symbol.png)

Wenn Sie mehr als einen Markt überwachen möchten, kann dieser Dialog direkt zu einem Multi-Symbol-Luncher werden:

- Sie können bis zu 10 Symbole gleichzeitig auswählen.
- Jedes Symbol kann sein eigenes Kapitalverteil haben.
- Die `Rebalance` Der Schaltfläche am oberen Rechten kann die derzeit ausgewählten Symbole gleichmäßig verteilen.
- Wechsel zwischen `Swap / Spot` nur den Filterbereich ändern. Es schreibt nicht still die bereits eingestellten Anzahlungen neu.

## Was dieses Schritt wirklich tut

Wenn Sie auf den Start-Button im Untergrund klicken, erstellen oder neu verwenden die Bot-Task für die ausgewählten Konten und Symbole und starten sie automatisch.

Das bedeutet:

- Es analysiert nicht nur einmal und stoppt.
- Es gibt nicht nur eine Bestellung und Stop.
- Wenn Sie Konten aus mehreren Austauschs ausgewählt haben, teilt das System sie in Exchange-spezifische Aufgaben.
- Wenn ein Symbol nicht auf dem Zielwechsel angepasst werden kann, wird es statt der falschen Aufgabe zu ersetzen.
- Nach einem erfolgreichen Start öffnet der UI zunächst das Bot-Detailspanel, so dass Sie sofort die Logs und Parameter überprüfen können. [Auto-Tab für](auto-trade-tab.md) für die laufende Verwaltung.

## Diese Parameter sind am wichtigsten

### Konten

Wählen Sie erst Testnet-Konto.Nachdem zu viele Konten beteiligt sind, wird die Lösung von Problemen viel schwieriger.

Wenn Sie mehrere Konten gleichzeitig auswählen, fusioniert das System sie nicht in eine unbequeme Aufgabe.

### Gesamtkapital

Dies ist näher an den „totalen Kapitalpool zur Verfügung zu dieser automatischen Aufgabe“, nicht eine unbegrenzte Position.

Wenn Sie mehrere Symbole wählen, wird dieses Gesamtkapital nach den Verteilungsraten unten weiter geteilt.

### Leviere

Dies ist die Standardlayout, die in die automatische Aufgabe geschrieben wird, wenn sie geschaffen wird. Das bedeutet nicht, dass jede zukünftige Bestellung den Austausch oder Kontogrenze überschreitet kann. Wenn der angestellte Layout außerhalb des zulässigen Bereichs liegt, hängt das Endergebnis immer noch von der Austauschansprüfung ab.

### Margin Mode

- `Cross` ist besser für frühzeitige Tests geeignet, da es leichter zu verstanden und weniger fragmentiert ist.
- `Isolated` Es ist besser, wenn Sie ausdrücklich die Risikopferung pro Position wünschen.

### Die Überwachungsregel

- `Fixed interval analysis`Überprüfen Sie auf einer festen Minute.
- `Analyze again after flat`: Warten Sie, bis die vorherige Position geschlossen ist, bevor der nächste Zyklus beginnt.

Wenn Sie den Workflow noch validieren, bevorzugen `Fixed interval analysis` Denn das Rhythmus ist einfacher zu vorhersagen.

### Analyse der Zeit

Dies entscheidet, welchen Zeitraum die automatische Aufgabe nach dem Start verwendet wird. Es sollte in der Regel den Zeitraum entsprechen, der im Chart angezeigt wird, wenn Sie es starten, es sei denn, Sie haben einen klaren Grund, sie zu trennen.

### Symboler Auswahl und Verteilung Raten

Sie können ein Symbol oder mehrere wählen.Wenn Sie mehrere wählen, vergessen Sie nicht, die Prozentsatz für jedes Symbol zu überprüfen.

Wenn dies Ihr erstes Versuch ist, halten Sie nur ein ausgewähltes Symbol statt alle 10 Slots sofort zu füllen.

## Wo nach dem Start zu überprüfen

![Auto-trade task list](../assets/ui/en/auto-trade-panel.png)

Nach einem erfolgreichen Start erscheint das Bot-Detail-Panel meistens zuerst. Das ist Ihr erstes Ort, um die ersten Logs, Parameter und die nächste Analysezeit zu überprüfen.

Dann zurück zum Untergrund [Auto-Tab für](auto-trade-tab.md) Und überprüfen Sie drei Dinge:

- Ob die Aufgabe wirklich geschaffen wurde.
- Ob der aktuelle Staat `running`, `analyzing`oder `stopped`.
- Ob Gewinn, Gewinnrate und die nächste Analyse Zeit ändern sich normal.

Wenn Sie später detaillierte Parameter angepasst haben, geben Sie die detaillierten Einstellungen für die entsprechende Aufgabe aus den Aktionsknoten auf der rechten Seite der Aufgabeliste ein.

## Empfohlene erste Nutzung

1. Wählen Sie nur ein Testnet-Konto aus.
2. Wählen Sie nur ein Symbol.
3. Verwenden Sie minimale Kapital und relativ niedrige Laufzeit.
4. Lassen Sie es für eine Weile laufen und beobachten Sie die Aufgabe-Status plus Geschichte.
5. Nur dann sollten Sie die Anzahl der Symbole und die Größe des Kapitals schrittweise erhöhen.

!!! warning "Do not treat it as one-click managed trading"
    Die Wert dieser Button ist, dass es die Aufgabe Startup beschleunigt. Es beseitigt nicht die Notwendigkeit, Konto-Erlaubnisse, Markttyp, Laufzeit, TP / SL oder Exchange-spezifische Unterschiede zu bestätigen.

Weiter geht es mit [Auto-Tab für](auto-trade-tab.md) oder [AI und Automatisierung](ai-automation.md).
