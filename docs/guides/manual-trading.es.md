# Trading manual

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/guides/manual-trading/)

El local TradeArk UI es adecuado para dos cosas:

1. Ver gráficos, cuentas, posiciones, pedidos y registros históricos desde una sola interfaz.
2. Completando la misión manual, el establecimiento de TP / SL y las acciones de limpieza en la misma página.

Si no estás familiarizado con la página, leer [UI Revisión](ui-tour.md) Primero de

## Las áreas más valiosas para entender primero

- Mapa y área de mercado: utilizado para el símbolo actual, el calendario y el contexto de precios. [Temas y Timeframe](chart-workspace.md).
- Área de cuenta y activos: usados para cuentas conectadas, balances y estado. [Los activos Tab](assets-tab.md) y [Centro de Cuentas](account-center.md).
- Posiciones y áreas de pedidos: utilizados para las posiciones actuales, ordenes abiertas, TP / SL, y historia. [Posiciones Tab](positions-tab.md), [Tabuela de orden abierto](open-orders-tab.md), [Historia de la orden Tab](order-history-tab.md)y [Historia de la posición Tab](position-history-tab.md).
- Área de entrada de pedido: usada para las órdenes manuales, el modo de margen y los órdenes de desencadenamiento. [Panel de orden](order-panel.md).

## Funciones básicas de la zona de orden correcta

La zona de orden a la derecha es el campo principal de batalla para el comercio manual. Las funciones más comunes son:

- Seleccione una o más cuentas.
- Elegir `Open` / `Close`.
- Elegir `Long` / `Short`.
- Elegir `Market` / `Limit` / `Trigger`.
- Introducir la cantidad.
- Modificación de la margen y el modo de movimiento.
- Apuesto `TP / SL`.
- Después de la ejecución, confirmar el resultado a través de las tablas abiertas.

## Controles mínimos antes de la entrega manual

!!! tip "Check first, then click"
    1. ¿La cuenta actual es una cuenta de testnet?
    2. ¿El mercado actual `spot` o `swap`?
    3. ¿Es el símbolo realmente lo que quieres, como `BTCUSDT`?
    4. ¿La cantidad que se introduce en las monedas, en lugar de lo que equivocadamente supone es contratos o USDT ¿Noción ?
    5. ¿Es correcto el movimiento, la acción y el abierto/cerrado?

## Tipos de orden

| Tipo | Usos típicos | Notas |
| --- | --- | --- |
| Orden de mercado | ejecución inmediata | La forma más fácil de comprobar que el camino final funciona |
| Limitación de orden | Reserva una orden a un precio objetivo | Require a `price` |
| Trigueras orden | Después de que se alcance el precio del trigger | Principalmente destinado a los flujos de trabajo y necesidades `trigger_price` Más `trigger_direction` |

El UI actual tiene un soporte más completo para las órdenes de lanzamiento en los mercados de cambio perpetuos.En los flujos de trabajo, prefieren el mercado o la limitación de las órdenes y confían en el estado del cambio real sobre las presunciones.

## El flujo de cambio típico

1. Seleccionan el intercambio y `swap`.
2. Seleccione el símbolo y el tiempo.
3. Elegir `buy` o `sell`.
4. Elegir `open` o `close`.
5. En el UI actual, el significado de entrada estándar es la cantidad de activo base.
6. Configura el modo de margen y la carga si es necesario.
7. Elegir el mercado, límite o comisión.
8. Configure TP/SL después de que el pedido sea abierto si es necesario.

## Dónde verificar después de la ejecución

Después de poner un pedido, no solo ver si el botón aparece para tener éxito. inmediatamente verificarlo desde las tablas abiertas:

- `Positions`Confirmar si apareció una posición real.
- `Open Orders`Confirmar si un límite o una orden de desencadenamiento está realmente pendiente.
- `Order History`Confirmar si la orden se envió y se llenó.
- `Position History`Confirmó cómo se cerró la posición.
- `Assets`Confirmar si los equilibrios cambian.

## Tipo de flujo de comercio

1. Seleccionan el intercambio y `spot`.
2. Seleccione el símbolo.
3. Introduce la compra o venta de cantidad.
4. Utilice un mercado o una orden limitada para completar el comercio.
5. Utilice acciones de cierre o cancelación individual cuando sea necesario.

## T / S sugerencias de uso

TradeArk Apoya la configuración de ganar y dejar de perder por posiciones.El consejo principal es:

- Confirmamos que la posición realmente existe primero.
- Luego, póngase en marcha el TP/SL según la dirección larga o corta.
- Siempre que los informes de cambio limiten, el tamaño de la posición insuficiente o las diferentes capacidades de testnet, confía en el resultado de la API sobre las suposiciones.

En el interior de la UI, el flujo de trabajo más fácil es abrir primero la posición y luego utilizar `TP/SL` En la tabla de posiciones, añade protección.

## Cancelaciones y limpieza de un clic

Las acciones de limpieza más comunes en el comercio manual son:

- Cancelar los pedidos abiertos.
- Cancelación de TP / SL.
- Cierra la posición de cambio actual o vende las posiciones actuales.

El `Batch Tools` La sección en el fondo del panel derecho puede ayudarle a limpiar rápidamente los riesgos a través de varias cuentas, pero siempre verifique las cuentas actualmente seleccionadas antes de ejecutar.

Antes de cualquier acción, confirme la cuenta actual y el mercado escribe una vez más para evitar operar en la cuenta equivocada.

## Primero ejercicio manual

Utilice la prueba para completar una secuencia mínima primero:

1. Leer los equilibrios.
2. Un mínimo de orden del mercado.
3. Confirmamos que la posición aparece.
4. Se establece un TP / SL par.
5. Ejecutar una acción de cierre o limpieza.

Después de completar esta secuencia, se [AI y la automatización](ai-automation.md).

Si quieres automatizar estas acciones, va a [El apendice (Advanced)](../reference/api.md).
