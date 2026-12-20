# Trading automático

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/guides/auto-trade-tab/)

El `Auto Trade` La tabla es el punto de entrada principal para las tareas de bot. No se trata sólo de crear. Se trata de revisar el estado actual, verificar los retornos, verificar el estado y comenzar o detener las tareas.

![Auto trade tab](../assets/ui/en/auto-trade-panel.png)

Si quieres crear una tarea automática primero desde el botón de la parte inferior derecha, leer [Un clic de auto](auto-trade-launcher.md) Esta página es más sobre “cómo seguir verificando y gestionando tareas después de que ya existen”.

## Lo que puedes ver en esta página

- ¿Cuántas tareas automáticas existen actualmente?
- ¿Qué tareas se están llevando a cabo?
- ¿Qué símbolos y cuentas están vinculados a cada tarea?
- ¿Qué modelo de inteligencia artificial, regla de seguimiento y el tiempo están siendo utilizados?
- Retorno, tasa de ganancia, estado reciente y botones de acción.

## Las acciones más comunes aquí

- Crea una nueva tarea automática.
- Deja el bot actual.
- Repara una tarea interrumpida.
- Descarga una tarea que ya no necesitas.
- Confirmar si una tarea de lado del gráfico recientemente lanzado está realmente funcionando.

## Cuando tiene sentido empezar a usar esta página

1. Ya ha completado al menos una validación manual de éxito.
2. Ya ha confirmado que las lecturas de cuenta, la historia y el comportamiento TP / SL son generalmente normales.
3. Ya ha pasado el test de conexión de modelo AI primero.

## Usar sugerencias

- Desarrollar las tareas automáticas en la prueba primero.
- Comienza con una cuenta única, un símbolo único y un pequeño tamaño de capital.
- Los retornos y las tasas de ganancia son sólo capas resumidas. todavía necesita mirar atrás en la historia de la orden y la historia de la posición.

!!! warning "Do not treat auto trade as a no-check switch"
    Las tareas automáticas sólo ejecutan sus reglas más rápido. no eliminan problemas causados por las permisiones de cuenta, tipo de mercado o diferencias específicas del intercambio.

A continuación, continúa con [El Centro de Modelos](ai-model-center.md) y [AI y la automatización](ai-automation.md).
