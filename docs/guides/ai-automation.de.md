# KI und Automatisierung

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/guides/ai-automation/)

TradeArk Es bietet auch eine lokale Ausführung für KI-Workflüsse und automatisierte Aufgaben.

![AI model management window](../assets/ui/en/ai-settings.png)

Wenn Sie planen, dass ein externes lokales Werkzeug Aktionen schreiben lässt, lesen [KI-Risikofirewall](ai-firewall.md) Das Modellfenster erklärt, wie man AI-Anbieter verbindet; die Firewall-Seite erklärt, wie man das tun kann, was jeder AI-Client nachdem der Modell beginnt, Anfragen zu machen.

## Zwei gemeinsame Verwendungssysteme

### 1. Die Analyse mit menschlicher Bestätigung

Dieser Modus eignet sich für neue Benutzer:

- AI analysiert den Markt und erzeugt Vorschläge.
- Sie überprüfen die Seite, Menge, Laufzeit und TP / SL im UI.
- Manual bestätigen Sie die endgültige Vollstreckung.

### 2. AI Analyse automatisierter Bots

Dieser Modus eignet sich für Benutzer, die bereits Konten, Marktinstellungen und Risikokontrolle validiert haben:

- Ein AI-Anbieter erstellen.
- Lassen Sie den lokalen UI oder Skripte den Analysefluss nennen.
- Verwenden Sie Bot-Tasks, um den Markt auf einem Zeitplan zu überwachen und die Strategie zu erfüllen.

## Die ersten zwei Dinge, die man im UI tun muss

Wenn Sie vor allem AI über die Schnittstelle verwenden, beginnen Sie mit diesen zwei Schritten:

1. Klicken Sie auf die Top `AI` Klicken Sie auf das Modellverwaltungspiel.
2. Testmodellverbindung zuerst, dann entscheiden Sie, ob es das Standardmodell machen.

Wenn Sie eine Feld-für-Feld-Input in das Fenster möchten, gehen Sie direkt zu [Das Modellzentrum](ai-model-center.md).

AI-Analyse und Auto-Handels sind nur nach dem Modellverbindung sinnvoll.

## Was das AI-Modellmanagementfenster tun kann

Aus dem Fenster im Bildschirm angezeigt, die häufigsten Funktionen sind:

- Überprüfen Sie die Modelle, die derzeit konfiguriert werden.
- Ein neues Modell hinzufügen.
- Setzen Sie das Standardmodell.
- Testverbindung für ein bestimmtes Modell.
- Ändern Sie die API-Basis URL, API-Schlüssel, Modellname und Systemanweisung.
- Veränderungen zu retten.

## Gemeinsame Konfigurationsartikel für automatische Bots

Basierend auf dem aktuellen UI, drehen sich automatisierte Aufgaben in der Regel um diese Elemente:

- Wechsel und Konten
- Ein oder mehrere Symbole
- Timeframe / Triggerfrequenz
- Kapitalgröße
- Lauf und Margin-Modus
- TP / SL Strategie
- Kühlzeit, Risikogrenze und Richtungsbeschränkungen

Multi-Symbol Bots können in der Regel ein individuelles Verteilungsverhältnis für jedes Symbol definieren, anstatt eine gleichmäßige Spaltung zu zwingen.

## AI-Eintragspunkte innerhalb des Charts

Neben dem Top `AI` Die Schaltfläche enthält auch AI-bezogene schnelle Eingänge im rechts unteren Winkel.

- Anschließung der Analyse für das aktuelle Symbol.
- Mehrere Modelle auf demselben Markt für einen Vergleich.
- Die Eingangs-Automatik fließt direkt aus dem Chart.

Wenn Sie sehen möchten, wie jeder Button, Laden-Status und die Ergebnisse der Karte aussehen, gehen Sie direkt zu [Bottom-Right Analyse](ai-chart-analysis.md).

Wenn Sie bereits ein AI-Wert haben und sehen möchten, was nach dem Klicken auf die Ergebnissekarte erscheint, welche Werte automatisch ausgefüllt werden und was nach der Bestätigung passiert, gehen Sie direkt an [Quick Order Modal](ai-quick-order.md).

Wenn Sie den vollständigen Start-Workflow für die Chart-Seite `One-Click Auto Trade` Button, gehen Sie direkt [Ein-Click Auto-Handel](auto-trade-launcher.md).

Für den täglichen Gebrauch werden automatische Aufgaben hauptsächlich von unten überprüft und verwaltet. [Auto-Tab für](auto-trade-tab.md).

Wenn Sie noch neu zum Produkt sind, behandeln Sie AI als zusätzliches Beobachtungsschicht zuerst, nicht als etwas, das alles für Sie entscheidet.

## Fakten, die Sie vor der Automatisierung bestätigen müssen

!!! warning "Do not skip this step"
    Bevor Sie die Automatisierung ermöglichen, müssen Sie manuell überprüfen:

    1. Die Rechnungsbehörden sind richtig.
    2. Der Testweg ist richtig.
    3. Das Symbol und der Marktart sind richtig.
    4. Manualbestellungen können erfolgreich sein.
    5. TP / SL funktioniert wirklich in Ihrem Ziel-Austauschumfeld.

## Empfohlene Rollstücke

1. Read-only Mode: Beginnen Sie mit dem Lesen von Marktdaten.
2. AI-Vorlage: Lassen Sie AI Vorschläge, aber nicht automatisch bestellen.
3. Kleinschaltiges Automatisieren auf Testnet: Laden Sie Bots nur im Testnet.
4. Kleine Live-Rollout: Beginnen Sie mit der Mindestkapitalgröße.
5. Die Skala-Symbolen und das Kapital werden nur nach Stabilität bewiesen.

## Automatisierung Beratung

- In der fixen Kapitalmodus, behandelt `positionSize` als Gesamtkapital der Strategie, nicht als unendlich erweiterbare Einzelhandelgröße.
- Jede Statistik ist nur eine Referenz. Real Füllungen und realisierte PnL sollte immer gegen Austauschanträge und Geschichte bestätigt werden.
- Wenn die Märkte sich heftig bewegen, priorisieren Sie die Überprüfung der Automatisierung gegen die Bestellgeschichte.

## Grenzen beim Anschluss externer AI-Tools

Wenn Sie verbinden TradeArk zu OpenClaw, Claude Code, Codex, oder jede andere lokale Agent-Workflow, halten Sie diese Grenze in Denken:

- Vorzugsweise speichern Sie die Bestätigung innerhalb des lokalen Exekutive.
- Wenn möglich, verwenden `account_id` Statt Rohschlüssel auf jede Anfrage zu senden.
- Beginnen Sie mit Lesen-einfacher Genehmigungen auf der AI Seite und erweitern Sie den Zugang schrittweise.

Für den vollständigen Fluss der Erstellung von Namenkunden, der Einstellung des Kontos, die Definition von Vorhandelsgrenzwerten und das Verständnis von Wachtermaßnahmen, weiter [KI-Risikofirewall](ai-firewall.md).

Nur wenn Sie eine Skript-AI-Integration oder einen externen Werkzeugfluss benötigen, sollten Sie [API Appendix (Vorstehende)](../reference/api.md).
