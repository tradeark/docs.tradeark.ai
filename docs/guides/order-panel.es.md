# Panel de órdenes

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/guides/order-panel/)

El panel de pedido correcto es la zona en todo el UI donde necesita operar con mayor cuidado. Es responsable de la entrega real de los pedidos, y también mantiene las herramientas de limpieza del paquete.

![Right order panel](../assets/ui/en/order-panel.png)

## Lo que contiene este panel

- Un selector de cuentas con soporte multi-cuento.
- `Open / Close` El cambio.
- `Long / Short` Conversación o dirección de compra/venta en modo de lugar.
- `Market / Limit / Trigger` Tipo de cambio.
- Precio, precio de desliza, cantidad, movimiento y campos de modo margen.
- A `TP / SL` TOGLAS →
- El botón de presentación.
- Un botón de datos refresco.
- herramientas de basura, como cerrar un clic y cancelar un clic para las órdenes abiertas.

## Recomendado primer uso

1. En primer lugar, confirmar que el tipo de cambio, el mercado y el símbolo son correctos.
2. Seleccione una cuenta de test aquí.
3. Elegir si eres `opening` o `closing`.
4. Elegir la dirección.
5. Elegir el tipo de orden.
6. Introduce la cantidad y sólo luego establezca el modo de levante y margen si es necesario.
7. Apuesto `TP / SL` Cuando se necesita protección.
8. Después de la presentación, inmediatamente verifique el resultado desde las tablas de posición inferior, pedidos y historia.

## Los errores más fáciles en este campo

- Es necesario comprobar los chips de cuenta seleccionados.
- Reversan `Open` y `Close`.
- Reversan `Long` y `Short`.
- Intentar utilizar un tipo de pedido que no se ajuste al tipo actual del mercado.
- No se entiende que la cantidad está actualmente en unidades de activo básico.

## Cuando utilizar las herramientas de batch

- Cuando limpiar el riesgo a través de múltiples cuentas a la vez.
- Cuando necesitas cerrar todas las posiciones actuales rápidamente.
- Cuando necesitas cancelar todos los pedidos abiertos en un solo pasaporte.

!!! warning "Batch tools usually have a wider blast radius"
    Siempre revisar las cuentas actualmente seleccionadas antes de ejecutar. errores aquí generalmente tienen un mayor impacto que los errores en una sola orden.

A continuación, continúa con [Posiciones Tab](positions-tab.md), [Tabuela de orden abierto](open-orders-tab.md)y [Comercio manual](manual-trading.md).
