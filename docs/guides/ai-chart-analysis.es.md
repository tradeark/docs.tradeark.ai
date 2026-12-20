# Análisis de IA

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/guides/ai-chart-analysis/)

Este grupo de botones es el punto de entrada más rápido dentro del área de gráfico. Se diseñó para el flujo de trabajo “ver primero el símbolo actual, luego inmediatamente pedir un modelo para un juicio técnico”, en lugar de desviar a través del diálogo de las configuraciones superiores.

## ¿Cómo se ve la entrada

![Bottom-right AI menu](../assets/ui/en/ai-fab-panel.png)

Este grupo de entrada tiene tres capas de uso:

- Haz clic en una tarjeta de modelo para analizar el símbolo actual con sólo un modelo.
- Clic en `Analyze with All Models` Comparar varios modelos en el mismo mercado.
- Clic en `One-Click Auto Trade` para entrar en el lanzador de tareas automáticas directamente.

!!! tip "Two trigger styles"
    La pequeña derecha `AI` El botón puede desencadenar la análisis estándar directamente.El movimiento sobre ella expande el menú completo, que es mejor cuando se quiere elegir un modelo explícitamente o abrir la automatización.

## ¿Qué pasa después de que comience el análisis?

![AI analysis in progress](../assets/ui/en/ai-analysis-loading-glm-5-1.png)

Después de que se inicia la análisis, la zona del gráfico entra en un estado de espera.

- El botón de derecha abajo se convierte en un estado de carga.
- Un estilo de escaneamiento visual sobre el gráfico.
- El símbolo y el tiempo actual permanecen inalterados, y el resultado se añade de nuevo al gráfico actual cuando vuelve.

Este paso puede tardar unos segundos o mucho más, dependiendo del proveedor de modelo, las condiciones de red y la longitud actual. no siga haciendo clic en varios modelos durante el cargamiento, o se hace difícil decir qué solicitud produjo el resultado final.

## Cómo leer el resultado

![AI analysis result card](../assets/ui/en/ai-analysis-result-card.png)

Después de completar la análise, aparece una tarjeta de resultado en el lado izquierdo del gráfico.

- `Primary model`¿Qué modelo se utilizó para la producción final?
- `Bullish / Bearish / Neutral`La dirección del juicio de AI.
- `Strength`Una referencia numérica de lo fuerte que es esa visión.
- `Pattern`Un rótulo estructural como la continuidad, el retorno o la consolidación.
- `Summary`Una conclusión comprimida que se puede leer por el hombre basada en un contexto multi-tempo y indicador.
- `Support / Resistance`Las principales áreas de precio que vale la pena ver a continuación.

## Lo que significa el botón de fondo en la tarjeta

El `Quick Long` o `Quick Short` El botón en el fondo de la tarjeta de resultado no pasa por la confirmación y envíe un pedido inmediatamente.

Se abre el [El Modal de la Orden rápida](ai-quick-order.md) y pre-completos de

- La dirección propuesta por el
- El actual defecto de la
- Valores de referencia TP / SL derivados del apoyo y la resistencia
- Las cuentas seleccionadas actualmente, o una cuenta por defecto si no se ha seleccionado antes

Pero queda un detalle importante: `Quantity` No está lleno automáticamente. todavía necesita revisar y introducirlo por sí mismo.

En otras palabras, este paso es más cercano a “utilizar la salida de AI para rellenar el formulario más rápido”. Si el pedido se envía realmente todavía se decide dentro del modal de pedido.

## Un orden de uso más seguro

1. Confirmar que el cambio, tipo de mercado, símbolo y horario son correctos.
2. Elige un modelo en el que confías primero, y vea si la dirección y el resumen tienen sentido.
3. Decide si debe clicar `Analyze with All Models` para el cross-check.
4. Sólo si el resultado se ajusta ampliamente a su propia lectura de gráficos debe avanzar al flujo de pedido rápido o auto-trade.

## Cuando no lo sigas directamente

- No ha confirmado si la cuenta actual es una cuenta de testnet.
- No ha cumplido con éxito una orden manual normal.
- Sólo miró la conclusión de la IA y no revisó la estructura del gráfico y las tablas de historia abajo.

A continuación, va a [El Modal de la Orden rápida](ai-quick-order.md), [Un clic de auto](auto-trade-launcher.md)o [Comercio manual](manual-trading.md).
