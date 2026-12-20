# FAQ

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/reference/faq/)

## 1. Die Seite wird nicht geöffnet.Was sollte ich zuerst überprüfen?

Überprüfen Sie, ob der lokale Service zuerst online ist:

```bash
curl -fsS http://127.0.0.1:38182/health
```

Wenn der Gesundheitsprüfung nicht funktioniert, beginnen Sie nicht mit der Schuld auf der Frontseite. bestätigen Sie, dass der Prozess wirklich begonnen hat.

## 2. Warum kann ich die Seite öffnen, aber das Gleichgewicht läßt nicht?

Normalerweise sollten Sie diese Kategorien zuerst überprüfen:

- Die Kontoumgebung ist falsch, zum Beispiel wurde ein Live-Schlüssel konfiguriert `testnet=true`.
- Spot und Swap Testnet-Kreditials sind nicht das gleiche Set.
- Der API-Schlüssel hat nicht genug Erlaubnisse.
- A erforderlich `passphrase` nicht gefüllt wurde.

## 3. Warum ist die Windows Ein ZIP statt ein Installer?

Die derzeitige Primär Windows Das ist der Portable ZIP: `tradeark_windows_portable.zip`Seine Vorteile sind die Einfachheit, keine Admin-Abhängigkeit und direkte Extraktion-und-Rennenverhalten, die sich an einen lokalen Browser-Stil gut passen.

Wenn Sie die Anweisungen aktualisieren möchten, gehen Sie direkt zu [Aktualisierung und Wartung](../guides/update-maintenance.md).

## 4. Wo macht Windows Nach dem Start?

Das ist default öffnet:

```text
http://127.0.0.1:38182/
```

## 5. Warum funktioniert Testnet, aber Live-Handels versagt?

Weil viele Austausch separaten Testnet und lebendige Umgebungen völlig: Hosts, Erlaubnisse, Schlüssel und Konto-Systeme sind alle anders.

## 6. Wie andere Personen auf der Seite zugreifen können Linux Der Server?

Zwei Bedingungen müssen wahr sein:

1. TradeArk Er lernt und läuft normalerweise.
2. Die Server-Firewall oder die Sicherheitsgruppe ermöglicht den Port `38182`.

Dann erreicht sie mit:

```text
http://<server-ip>:38182/
```

## 7. Kann GitHub Pages die gesamte Projekt-Website direkt betreiben?

GitHub Pages kann nur eine statische Dokumentation-Website veranstalten. es kann nicht das Hintergrund dieses Projekts ausführen und es kann den lokalen Durchführer nicht ersetzen.

## 8. Nach der Trennung der Docs-Website und der Hauptseite, wo sollten Sie Live-Link herunterladen?

Die empfohlene Division ist:

- GitHub Pages wird die Dokumentation verfasst.
- Installation von Script, ZIPs, DMGs und Linux Binäre bleiben auf der Haupt-Download-Website [Einführung / #Install](https://tradeark.ai/#install) oder auf GitHub veröffentlicht.
- Die Docs beziehen sich nur auf die offiziellen Download-URLs.

## 9. Warum funktioniert mein TP / SL nicht wie erwartet?

Schauen Sie sich diese zuerst an:

- Ob die Position wirklich existiert.
- Ob Sie derzeit im Testnet sind.
- Ob die aktuelle Wechselumgebung diesen TP / SL-Modus unterstützt.
- Ob der Auslöser und der Preis vernünftig sind.

In Testnet-Workflows sind die Wechselbestimmungen in der Regel vertrauenswürdiger als der UI-Buttonstatus.

## 10. Sollte ich zuerst manuelle Handels oder Automatisierung lernen?

Manual erst, dann Automatisierung. zumindest, diesen Fluss einst zu Ende abschließen: Lesen Sie die Balance -> Eine Position öffnen -> Check Positionen -> Getränke TP / SL -> Schließen Sie die Position. erst nachdem Sie AI automatisch ausführen lassen sollten.
