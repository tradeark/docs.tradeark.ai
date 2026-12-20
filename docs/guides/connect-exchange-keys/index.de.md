# API-Schlüssel verbinden

> Automatisch übersetzt. Prüfen Sie vor dem Handel das englische Original. [English](https://docs.tradeark.ai/guides/connect-exchange-keys/)

Dieser Leitfaden konzentriert sich auf nur eine Sache: wie man API-Schlüssel sicher erstellen und wie man diese Schlüssel mit TradeArk.

Wenn Sie die Feld-für-Feld-Erklärung des Kontos erstellen möchten, lesen Sie [Kontozentrum](../account-center.md)Wenn Sie nur den In-App-Flow benötigen, lesen [Kontos hinzufügen](../add-account.md).

## Exchange Registrierung

Wenn Sie kein Austauschkonto haben, verwenden Sie diese TradeArk Registrierungslinks zuerst:

- [OKX Registrierung Link](https://www.okx.com/join/TradeArk)
- [Binance Registrierung Link](https://www.binance.com/join?ref=TradeArk)
- [Bitget Registrierung Link](https://partner.bitget.com/bg/signalhors)
- [Bybit Registrierung Link](https://www.bybit.com/invite?ref=4LORQ0)
- [Gate.io Registrierung Link](https://www.gateport.business/share/SIGNALHO)

## Warum Sie Feuerwehr benötigen

TradeArk Verwenden Sie die Exchange API-Schlüssel, um Balanzen zu lesen, Positionen zu lesen und Trades auf dem gewählten Exchange-Konto zu senden.

!!! warning "Never enable withdrawal"
    Wenn Sie einen Austausch-API-Schlüssel erstellen, geben Sie nur die Mindestgenehmigungen für den Handel und das Konto lesen.

## Ein API-Schlüssel kann oft mehrere Märkte bedecken

Für die meisten Austauschs kann ein API-Schlüssel sowohl Spot als auch Swap-Daten laden. Die Ausnahme ist, dass einige separate Umgebungen oder Märkte austauschen und verschiedene Schlüssel für unterschiedliche Abschnitte benötigen.

## Bevor Sie beginnen

- Halten Sie das letzte Schlüssel-Display-Fenster geöffnet, bis Sie den API-Schlüssel kopieren und in das Geheimnis TradeArk.
- Vorzugsweise Testnet oder Demo-Kreditials für die erste Verbindung.
- Wenn der Austausch eine Passwort oder API-Passwort erfordert, speichern Sie es sofort mit dem Schlüssel zusammen.
- Bildschirms und Buttonzeichen auf Austauschseiten können sich im Laufe der Zeit ändern, aber der Fluss bleibt weitgehend das gleiche.

## Auswechslungsspezifische Tutorials

1. [OKX](okx.md)
2. [Binance](binance.md)
3. [Bitget](bitget.md)
4. [Gate.io](gate.md)
5. [Bybit](bybit.md)
6. [Die Schlüssel hinzufügen TradeArk](tradeark.md)

Empfohlene Bestellung: erstellen Sie den Schlüssel auf dem Austausch, dann wechseln Sie zurück TradeArk und die Verbindungstest vor dem Speichern des Kontos abschließen.
