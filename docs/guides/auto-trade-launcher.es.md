# Iniciar trading automático

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/guides/auto-trade-launcher/)

`One-Click Auto Trade` Es el rápido lanzador dentro del menú AI de la parte inferior derecha de la zona de gráfico. no es “manejar una orden de mercado para mí ahora”. es “crear y iniciar tareas automáticas rápidamente para el símbolo actual, el calendario actual, y las cuentas que seleccionaste”.

## ¿Cómo es el diálogo de lanzamiento

![One-click auto trade launch dialog](../assets/ui/en/auto-trade-launcher.png)

Este diálogo pone los parámetros de inicio más frecuentes en una pantalla:

- Cuentas Seleccion
- Total capital
- Levante
- Margen de moda
- Reglas de monitoreo
- Análisis de tiempo
- Filtración de símbolos y selección multi-símbolo
- Procentaje de capital por símbolo

La línea en la parte superior, como `BYBIT / NOTUSDT / 1h`Esto significa que el lanzador está heredando el intercambio, símbolo y tiempo que su gráfico está mostrando actualmente.

## ¿Qué tipo de símbolo parece

![Multi-symbol auto trade setup](../assets/ui/en/auto-trade-launcher-multi-symbol.png)

Si quieres monitorear más de un mercado, este diálogo puede convertirse en un lanzador multi-símbolo directamente:

- Puedes seleccionar hasta 10 símbolos a la vez.
- Cada símbolo puede tener su propio ratio de asignación.
- El `Rebalance` El botón en la derecha superior puede redistribuir los símbolos actualmente seleccionados de forma uniforme.
- Cambiar entre `Swap / Spot` Sólo cambia el alcance del filtro. no reescribe silenciosamente las atribuciones que ya has establecido.

## ¿Qué hace realmente este paso

Cuando haga clic en el botón de inicio en la parte inferior, el sistema crea o reutiliza las tareas Bot para las cuentas y símbolos seleccionados, y las inicia automáticamente.

Esto significa:

- No se analiza una vez y se detiene.
- No solo pone una orden y se detiene.
- Si selecciona cuentas de varias intercambios, el sistema las divide en tareas específicas de cambio.
- Si un símbolo no se puede ajustar en el intercambio objetivo, se desliza en lugar de obligar a la tarea equivocada a ser creada.
- Después de un lanzamiento exitoso, el UI abre primero el panel de detalles del Bot para que pueda inspeccionar los registros y los parámetros inmediatamente. [El automóvil Tab](auto-trade-tab.md) para la gestión continua.

## Estos parámetros son los más

### Cuentas

Sólo seleccione las cuentas de testnet primero. una vez que se involucran demasiadas cuentas, la solución de problemas se vuelve mucho más difícil.

Si selecciona varias cuentas al mismo tiempo, el sistema no las fusionará en una tarea vaga.

### Total capital

Esto es más cercano a “el total de capital disponible para esta tarea automática”, no un límite por posición.

Si selecciona varios símbolos, este capital total se divide de manera adicional según las proporciones de asignación que se encuentran a continuación.

### Levante

Esto es el depósito por defecto escrito en la tarea automática cuando se crea. no significa que cada pedido futuro pueda depender de los límites del intercambio o cuenta. Si el depósito solicitado está fuera del alcance permitido, el resultado final todavía depende de la respuesta del intercambio.

### Margen de moda

- `Cross` Es más adecuado para las pruebas tempranas porque es más fácil de razonar y menos fragmentada.
- `Isolated` Es mejor cuando deseas explícitamente la separación de riesgo por posición.

### Reglas de monitoreo

- `Fixed interval analysis`• Verificar en un minuto fijo.
- `Analyze again after flat`Espera hasta que se cierre la posición anterior antes de comenzar el próximo ciclo.

Si todavía está validando el flujo de trabajo, prefiera `Fixed interval analysis` El ritmo es más fácil de predecir.

### Análisis de tiempo

Esto decide qué rango de tiempo la tarea automática seguirá utilizando después de iniciar. generalmente debe corresponder al rango de tiempo mostrado en el gráfico cuando lo lanza, a menos que tenga una razón clara para separarlos.

### Selección de símbolos y las proporciones de asignación

Puedes elegir uno o varios símbolos.Si eliges varios, no te olvides de revisar la porcentaje dividida para cada símbolo.

Si es tu primer intento, mantenga sólo un símbolo seleccionado en lugar de llenar todas las 10 placas inmediatamente.

## Dónde ver después del lanzamiento

![Auto-trade task list](../assets/ui/en/auto-trade-panel.png)

Después de un lanzamiento exitoso, el panel de detalles del Bot suele aparecer primero.Esto es tu primer lugar para revisar los logs iniciales, los parámetros y el siguiente tiempo de análisis.

Y de vuelta al fondo [El automóvil Tab](auto-trade-tab.md) Y comprobar tres cosas:

- ¿Se creó realmente la tarea?
- Si el estado actual es `running`, `analyzing`o `stopped`.
- Si el beneficio, la tasa de ganancia y el tiempo de análisis se están cambiando normalmente.

Si necesita ajustar los parámetros más detallados más adelante, introduzca las configuraciones detalladas para la tarea correspondiente desde los botones de acción en el lado derecho de la lista de tareas.

## Recomendado uso por primera vez

1. Sólo seleccione una cuenta de testnet.
2. Sólo selecciona un símbolo.
3. Utilizar un capital mínimo y una rentabilidad relativamente baja.
4. Deja que se despliece por un tiempo y observe el estado de la tarea más historia.
5. Sólo después de esto debe aumentar gradualmente el número de símbolos y el tamaño del capital.

!!! warning "Do not treat it as one-click managed trading"
    El valor de este botón es que acelera la startup de tareas. no elimina la necesidad de confirmar las permisiones de cuenta, tipo de mercado, cobertura, TP / SL o diferencias específicas del cambio.

A continuación, continúa con [El automóvil Tab](auto-trade-tab.md) o [AI y la automatización](ai-automation.md).
