# Orden rápida con IA

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/guides/ai-quick-order/)

Este modal es la capa de confirmación entre el resultado de la tarjeta de inteligencia artificial y una presentación real. su valor no es para dejar el juicio para usted, sino para pre-plenar la dirección y las referencias de precio que la AI ya ha concluido así que no tiene que escribir todo de nuevo.

![AI quick order modal](../assets/ui/en/ai-quick-order-modal.png)

## Dónde viene este modelo

Cuando recibes una tarjeta de [Bottom-Right Analiza de la](ai-chart-analysis.md)El clic `Quick Long` o `Quick Short` En el fondo se abre esta modalidad.

- Si el hombre es un malvado, los `Long`.
- Si el hombre es malvado, los defeitos `Short`.
- Si no está de acuerdo con la dirección de la IA, todavía puede cambiarlo manualmente en la parte superior del modal.

## ¿Qué valores se rellenan automáticamente?

Este modal intentará llenar estos valores para usted primero:

- El actual `symbol` y el intercambio.
- La dirección que ha dado a la
- El actual defecto de la línea.
- Los precios de referencia TP / SL se derivan del apoyo y la resistencia.
- Las cuentas que están seleccionadas actualmente; si no se ha seleccionado antes, una cuenta disponible se selecciona para usted.

En la actualidad, cuando se cambia el `Short` Volver a `Long`Los valores de TP / SL se recuancian según lo que hace. no es sólo un cambio de color en el botón.

## ¿Qué valores todavía debes confirmarte?

Lo más fácil de mal entender es esto: `Quantity` No se rellenan automáticamente.

Antes de presentar, todavía tiene que confirmar al menos estos artículos por sí mismos:

- ¿Qué cantidad se debe utilizar?
- Si sólo las cuentas que desea todavía están seleccionadas.
- ¿El alivio se ajusta a los permisos de mercado y de cuenta actuales?
- ¿Los referencias de TP / SL se ajustan a su propio límite de riesgo?

Si selecciona varias cuentas a la vez, el botón de confirmación no significa “sólo colocar una orden”.

## Lo que sucede después de confirmar

Después de hacer clic en el botón de confirmación, el sistema funciona en este orden:

1. Recibe una orden abierta para cada cuenta seleccionada, uno por uno.
2. Para las cuentas donde el abierto ha logrado, espera brevemente y luego envía TP / SL en un paso separado.
3. agregará el éxito y los resultados fallidos de vuelta al actual.

Esto lleva a un hecho importante: `open order succeeded` y `TP / SL succeeded` No es la misma acción atómica.

Si una cuenta se abre con éxito pero el paso posterior TP / SL fracasará, el modal informará claramente de un éxito parcial en lugar de pretender que todo el proceso haya terminado limpiamente.

## Lo que verás durante la presentación

Una vez que comienza la presentación, un panel de registro en tiempo real se extiende en el lado derecho del modal. Es útil para identificar exactamente dónde está atrapado el proceso:

- ¿Cuál cuenta está enviando un pedido abierto?
- Cuáles son las cuentas que se han abierto con éxito.
- donde el TP/SL ha logrado o fracasado.
- Si el resultado final fue un éxito total, un fracaso parcial o un fracaso total.

Si todo sucede, el UI se desplaza automáticamente a la [Posiciones Tab](positions-tab.md) Si hay un fracaso parcial, el modal permanece abierto para que pueda continuar leyendo el log y ajustando la entrada.

## Recomendado uso por primera vez

1. Mantenga sólo una cuenta de testnet seleccionada primero.
2. Introduce una pequeña cantidad manualmente y confirma que no ha mal entendido la unidad o el lado.
3. No trate las cifras de TP/SL proporcionadas por AI como obligatorias.
4. Después de la conciliación, se [Posiciones Tab](positions-tab.md) y [Historia de la orden Tab](order-history-tab.md).

!!! warning "This is not no-confirmation trading"
    El modal de pedido rápido sólo hace que el formulario se rellene más rápido. no elimina la necesidad de confirmar la cantidad, la selección de las cuentas y las suposiciones de riesgo por sí mismos.

A continuación, continúa con [Panel de orden](order-panel.md) o [Un clic de auto](auto-trade-launcher.md).
