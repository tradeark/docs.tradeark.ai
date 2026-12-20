# Conectar claves API

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/guides/connect-exchange-keys/)

Este guía se centra en una sola cosa: cómo crear las claves de API de forma segura y cómo conectar esas claves a TradeArk.

Si quieres la explicación de campo por campo del formulario primero, leer [Centro de Cuentas](../account-center.md)Si sólo necesitas el flujo en la app, leer [Añadir cuentas](../add-account.md).

## Cambios de registro

Si ya no tienes una cuenta de cambio, utilice estas TradeArk Enlaces de registro primero:

- [OKX Enlaces de registro](https://www.okx.com/join/TradeArk)
- [Binance Enlaces de registro](https://www.binance.com/join?ref=TradeArk)
- [Bitget Enlaces de registro](https://partner.bitget.com/bg/signalhors)
- [Bybit Enlaces de registro](https://www.bybit.com/invite?ref=4LORQ0)
- [Gate.io Enlaces de registro](https://www.gateport.business/share/SIGNALHO)

## ¿Por qué necesitas las claves de fuego?

TradeArk Utiliza las claves de API para leer los balances, leer posiciones y enviar transacciones en la cuenta de cambio que elige.

!!! warning "Never enable withdrawal"
    Al crear una clave de API, otorgue sólo las permisiones mínimas necesarias para la negociación y las lecturas de cuenta.

## Una clave de API puede cubrir a menudo varios mercados

Para la mayoría de los intercambios, una clave API puede cargar tanto datos de punto como de cambio. La excepción es que algunos intercambian entornos o mercados separados y requieren diferentes claves para diferentes espaldas.

## Antes de comenzar

- Mantenga la ventana de pantalla clave final abierta hasta que termine copiando la llave API y en secreto TradeArk.
- Preferir testnet o credenciales de demostración para la primera conexión.
- Si el intercambio requiere una contraseña o una contraseña de API, guardarlo junto con la clave inmediatamente.
- Las pantallas y las etiquetas de botones en los sitios web de intercambio pueden cambiar con el tiempo, pero el flujo permanece ampliamente lo mismo.

## Tutorías de intercambio

1. [OKX](okx.md)
2. [Binance](binance.md)
3. [Bitget](bitget.md)
4. [Gate.io](gate.md)
5. [Bybit](bybit.md)
6. [Añade las claves a TradeArk](tradeark.md)

Orden recomendada: crea primero la clave en el intercambio, luego vuelve a TradeArk e completar el test de conexión antes de salvar la cuenta.
