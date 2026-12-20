# KI-Firewall

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/guides/ai-firewall/)

TradeArk Ein lokales AI-Risikofeuer für OpenClaw, Codex, Claude CodeSein Zweck ist einfach: Lassen Sie die lokalen Handelsfläche nutzen, ohne den AI unbegrenzte Rohwechselkreditials zu geben.

## Start in einfacher Modus (Entwicklung)

Neue Benutzer starten in einfachem Modus. Verwenden Sie den Modusschalter am oberen Rechten, um den vollständigen Editor zu öffnen. Ihr Browser erinnert sich an Ihre Wahl. Wenn Ihre installierte Version immer noch den ursprünglichen Editor öffnet, gehen Sie zum nächsten Abschnitt.

1. Wählen Sie **Setup Schutz** und wählen Sie ein Handelskonto. versuchen Sie zuerst ein Demo-Konto. für eine bestehende Einstellung, wählen Sie **Verwaltung Schutz**.
2. Erlauben Sie mindestens eine Option unter **Set Schutz**.
    - **Handelslimits** kann auf die **Wählt A Assistant**, **Alle Konten bestellen**, oder beide. Wenn beide ausgewählt werden, müssen AI-Bestellungen beides erfüllen. AI-Zugang beginnt als Lesen-ein. Konten geselegt zusammen teilen die neuen AI-Erlaubnisse und Quoten. Account-Grenzen decken manuelle, AI, bot und kopieren von Bestellungen über TradeArk.
    - **Risikoüberwachung** Unterstützt mehrere Regeln. Wählen Sie für jeden eine Bedingung, Dauer und Antwort. Regeln Standard nur für Warnungen. Konfigurieren Sie einen Benachrichtigungskanal für externe Warnungen.
3. Wählen Sie **Vorhersage** Überprüfen Sie die Konten und vorgeschlagene Ergänzungen.Vorsicht sendet keine Bestellungen.Konfirmen Sie alle Aktionen und Live-Konto separat, bevor Schutz erlaubt wird.

**Schutz** zeigt eine Karte pro Konto mit seinen AI-Erlaubnissen, Bestellchecken und Überwachungsregeln. **Verwaltung Schutz** um AI-Zugang hinzufügen, die Regeln anzufügen oder den vollständigen Editor zu öffnen. Änderungen in den gemeinsamen AI-Erlaubnissen beeinflussen jedes verbundene Konto. **Aktivitäten sehen** zeigt nur die Aktivität des Kontos und die anstehende Genehmigungen.

Wenn Sie Zugriff auf AI aktivieren, wählen Sie **Verbindung mit AI** für Anweisungen. die Selbstcheck kann eine blockierte Anfrage simulieren. um zu überprüfen, dass der Assistant den Client verwendet, senden Sie eine Lesungsanfrage unter dieser Identität und prüfen Sie den Client-Name und Zeit im Aktivitätslog. TradeArk.

## Finden Sie die Firewalls in Studio

Wählen Sie **KI-Firewall** am oberen. Verwenden Sie die linken Navigation auf breiten Bildschirmen oder schleppen Sie über die Tabs auf kleineren Bildschirmen. Wählen Sie einen Client oder Monitor, um seine Politik im Zentrum und Aktivität rechts zu sehen.

| Tab | Aufgabe |
| --- | --- |
| Übersicht | Überprüfen Sie aktivierte Kunden, überwachen Sie Gesundheit, Anfragen und Blöcke innerhalb von 24 Stunden, warten Genehmigungen und aktuelle Aktivitäten |
| Schutz | Verwaltung des Handelskonto, Start-up oder Revision-Aktivitäten |
| KI-Zugriff | Wählen Sie **+** einen Kunden hinzufügen und seine Konten und Aktionen begrenzen |
| Echtzeitschutz | Setzen Sie den Account Guard, um AI zu folgen oder Ihren eigenen Modus zu verwenden. **+** Wählen Sie ein Konto und einen Umfrageintervall |
| Maßnahmen | Überprüfen, welche Aktionen eine Regel auslösen kann |
| Prüfprotokoll | Anfragen durch den Kunden überprüfen |
| Blöcke & Antwort | Überprüfen blockierter Anfragen und Follow-up-Aktionen |

!!! warning "Check the active mode"
    In der Entwicklung, **Einfach** und **Fortgeschritten** Ändern Sie nur die Layout. Die Kontrolle unter der Navigation legt den Feuerwehrmodus fest. Der Überblick zeigt an, wann die verfügbare Prüfungshistorie die Statistiken begrenzt.

    In der Entwicklungsstruktur bietet Advanced Mode drei Optionen. **Beobachten** Die politischen Spiele, **Stärken** Verstöße auf Blöcke und **Aus** Pausen sowohl die KI-Politik und Kontoüberwachung. Switching bewahrt bestehende Freisetze und ändert nicht den Austauschkonto zwischen dem Demo und Live. Unabhängig konfigurierte KontoMonitoren wieder ihren eigenen Modus, wenn Sie neu aktivieren.

    Modusänderungen werden automatisch nach jeder bestellten Bestätigung gespeichert.Spear pending rule edits first.In älteren Versionen, die Firewall aktivieren, wählen Sie **Verstärkt ( Block )** und klicken **Firewall-Einstellungen speichern**Prüfen Sie zuerst ein Demo-Konto.

## Entwicklung auf Schutz

!!! warning "Version and scope"
    Diese Funktionen erfordern den aktualisierten Client und Service. Die Veröffentlichung dieser Anleitung aktualisiert Ihre Installation nicht. Speichern Sie und laden Sie Ihre Einstellungen zuerst auf ein Demo-Konto.

- **Modes**. Der Monitor erfährt den globalen Modus, es sei denn, Sie übertrieben. Beobachtet die Aufträge ohne Absagen von Bestellungen, Schließung oder Kündigung von Konten. In Exekutive, erlaubt Account Budgets umfasst Bestellungen, die durch TradeArk von API-Clients, AI, Kopierhandels und Bots. Bestellungen, die direkt an einen Austausch gesendet werden, sind außerhalb dieser Tür.
- **Budgeten**. Stellen Sie die Bestellung und tägliche Notionelle Grenzen, Lauf-und Duplikate-Limieten, reduzieren Sie nur Mode oder eine Frischheit Anforderung. Die täglichen Grenzen verwenden UTC und geschätzt notional bei der Lieferung. Ablehnte oder zeitlich abgeschlossenen Anfragen können Kapazität verbrauchen.
- **Gute und Datenfälle**Drawdown verwendet den erfassten Gipfel der geschätzten Aktie, berechnet von USD, USDT und USDC Balance plus unerfüllte Derivate P&L. Deposite und Rücknahmen beeinflussen diese Schätzung. Fehlende Daten unterbrechen nachhaltige Bedingungen. Erlauben die Frischheitskontrolle, um neue Exposition während der Frequenz zu blockieren.
- **Genehmigung und Umfang**. Bewilligung innerhalb von fünf Minuten. der nächste Monitor überprüft die Bedingungen erneut. Wiederstart klären, um Genehmigungen zu erhalten. Ein einziges Standort Schließen erfordert ein unzweifeltes Symbol und Seite. Eine Konto Schließung kann jede Swap-Position beeinflussen. Überprüfen Sie teilweise Fehler und Zeitabläufe am Austausch vor dem Rücktritt.
- **Schutz erforderlich**Ein Auslöserpreis stellt nicht angeschlossenes TP/SL-Cover fest. Eine verpflichtende Schutzregel blockiert Öffnungswänden, wenn das Auftragsinterface die erforderliche Schutze nicht verifizieren kann. Es legt keine Ersatzstoppungen.

## Was die Firewall schützt

Die Firewall sitzt zwischen einem AI-Client und tauscht Aktionen wie:

- Ein Befehl zu setzen
- Eine Bestellung annullieren
- Alle offenen Bestellungen abgeben
- Schließung Positionen
- Veränderung der Marge oder der Marge

Normale Lesungen wie Balanzen, Positionen, Geschichte, Symbole und Marktdaten können auf der gleichen lokalen Maschine bleiben wie zuvor.

## Die beiden Schichten

TradeArk Verwenden Sie zwei Schichten anstelle eines:

### 1. Pre-Trade Politik

Bevor eine schriftliche Anfrage an den Austausch übermittelt wird, TradeArk kann bewerten:

- die aufgehaltenen Konten der AI-Kunde erlaubt wird,
- Welche Routen sind erlaubt
- Welche Symbole oder Marktarten zulässig sind
- Leibung Dach
- Max oder Max notional
- Tages- oder Ratengrenze

Wenn die Anfrage nicht verfügbar ist, wird sie vor dem Austausch lokalisiert.

### 2. Post-Trade Wachschicht

Nach dem Auftreten kann ein zweites lokales Schicht Balanzen, offenen Bestellungen und Positionen beobachten.

- Erhöhen Sie eine Alarm
- Offene Bestellungen abgeben
- Flattenstausch exponiert
- Die Kunde freizut
- Die betroffene Konto freiziehen

Das bedeutet, dass die Feuerweile nicht nur schlechte Anfragen blockiert. Es kann auch reagieren, wenn ein vorher akzeptierter Workflow in unsichere Gebiete dreht.

## Typische Setup Flow

Wenn Sie ein externes lokales AI-Tool verbinden möchten, ist die sicherste Roll-Root-Betriebnahme:

1. Erstellen Sie einen namhaften AI-Client im lokalen Web-UI.
2. Binden Sie es nur an die gespeicherten Konten, die der Workflow verwendet werden sollte.
3. Halten Sie den Routenbereich zuerst eng.
4. Setzen Sie Laufzeit, Menge, Notion und Frequenzgrenze vor dem Erlauben von Schriften.
5. Erstellen Sie die bereit-to-paste oder Client-Anweisungen aus dem UI.
6. Beginnen Sie mit dem Lesen-nur Verhalten oder Testnet Verhalten zuerst.
7. Erlauben Sie echte Schreibrouten erst nach der Vollstreckung.

## Welche Betreiber sollten überprüfen

Bevor Sie einen AI-Workflow mit Live-Schriften vertrauen, bestätigen Sie:

- Das Zielkonto ist die richtige
- Der Markt- und Symbolbereich sind korrekt
- Die Austauschbehörden entsprechen dem geplanten Workflow
- Manualbestellungen gelingen bereits in der gleichen Umgebung
- TP / SL Verhalten ist in diesem exaktem Austausch eingesetzt
- Die Aktionen des Watchdogs werden vor dem ersten Live-Rennen verstanden

## Wichtige Grenzen

Die Feuerweile verbessert die Kontrolle, ersetzt aber nicht den Urteil des Betreibers.

- Es wird keine schlechte Strategie in eine gute.
- Es fixiert kein Austauschkonto mit übermäßigen Erlaubnissen.
- Es beseitigt nicht die Notwendigkeit der Testnet-VALIDATION.
- Es sollte nicht als Erlaubnis für die kleine Rollstuhlverbindung behandelt werden.

## Praktische Leitung

- bevorzugt `account_id` und lokale Konten sparen anstatt Roh-Schlüssel in jeder Anfrage zu senden.
- Verwenden Sie einen namens AI-Client pro Workflow, Bot oder Betreiber anstatt ein Token über alles zu teilen.
- Routen oder widerrufen Sie den Kunden schnell, wenn ein Workflow Eigentum oder Zweck ändert.
- Wenn ein Workflow nur eine Analyse benötigt, halten Sie es einfach und exponieren Sie keine Wörter.

## Wo weitergehen

- Für den Modellanbieter setup, weiter mit [Das Modellzentrum](ai-model-center.md).
- Für die Chart-Side AI-Funktionen, weiter mit [Bottom-Right Analyse](ai-chart-analysis.md).
- Für die geschriebenen Integrationsdetails und das Verhalten des Routes, weiter [API Appendix (Vorstehende)](../reference/api.md).
