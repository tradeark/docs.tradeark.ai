# IA y automatización

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/guides/ai-automation/)

TradeArk No es sólo una página de negociación manual. También proporciona una superficie de ejecución local para los flujos de trabajo de la IA y las tareas automatizadas.

![AI model management window](../assets/ui/en/ai-settings.png)

Si planea dejar que una herramienta local externa envíe acciones, lea [Cortafuegos de riesgos de IA](ai-firewall.md) La ventana de modelo explica cómo conectar a los proveedores de inteligencia artificial; la página de firewall explica cómo restringir lo que cada cliente de inteligencia artificial está permitido hacer después de que el modelo comience a realizar solicitudes.

## Dos modos de uso común

### 1. El análisis con confirmación humana

Este modo es adecuado para los nuevos usuarios:

- El mercado se analiza y genera sugerencias.
- Usted inspecta el lado, la cantidad, el levante y TP / SL en el UI.
- Confirmó manualmente la ejecución final.

### 2. El análisis de los botes automáticos

Este modo es adecuado para los usuarios que ya han validado cuentas, configuraciones de mercado y controles de riesgo:

- Configure primero un proveedor de AI.
- Deja que el UI o los scripts llamen el flujo de análisis.
- Utilice tareas de bot para monitorear el mercado en un horario y ejecutar la lógica estratégica.

## Las dos primeras cosas que hacer en el UI

Si usas principalmente la AI a través de la interfaz, comience con estos dos pasos:

1. Clic en la parte superior `AI` Entra en la ventana de gestión del modelo.
2. Testar la conectividad del modelo primero, luego decidir si hacerlo el modelo de carácter estándar.

Si quieres una introducción de campo por campo en esa ventana, va directamente a [El Centro de Modelos](ai-model-center.md).

El análisis de la inteligencia artificial y el auto-trado solo son significativos después de que la conexión del modelo esté funcionando.

## ¿Qué puede hacer la ventana de gestión del modelo AI

De la ventana que se muestra en la pantalla, las funciones más comunes son:

- Revisa los modelos que se están configurando actualmente.
- Añade un nuevo modelo.
- Definición del modelo default.
- Test de conexión para un modelo específico.
- Modificar la base de URL, clave API, nombre del modelo y instrucciones del sistema.
- Salva los cambios.

## Elementos de configuración comunes para los botes automatizados

Basado en la UI actual, las tareas automatizadas suelen girar alrededor de estos elementos:

- Intercambio y cuentas
- Uno o más símbolos
- Frecuencia de la frecuencia / trigger
- El tamaño de capital
- El modo de margen y el modo de margen
- La estrategia de TP/SL
- Tiempo de enfriamiento, límites de riesgo y restricciones de dirección

Los símbolos múltiples pueden definir una relación de alquiler individual para cada símbolo en lugar de forzar una división igual.

## Los puntos de entrada dentro del mapa

Además de la cima `AI` El botón, la zona de gráfico también contiene entradas rápidas relacionadas con la inteligencia artificial en el ángulo inferior derecho.

- Inicio de análisis rápido para el símbolo actual.
- Con el mismo mercado se utilizan múltiples modelos para la comparación.
- La automatización de entrada fluye directamente del gráfico.

Si quieres ver qué es cada botón, estado de carga y tarjeta de resultado, va directamente a [Bottom-Right Analiza de la](ai-chart-analysis.md).

Si ya tiene un resultado de la inteligencia artificial y quiere ver lo que aparece después de hacer clic en la tarjeta de resultado, qué valores se cumplen automáticamente, y qué sucede después de la confirmación, va directamente a [El Modal de la Orden rápida](ai-quick-order.md).

Si quieres el flujo de trabajo completo para el mapa `One-Click Auto Trade` Botón, va directamente a [Un clic de auto](auto-trade-launcher.md).

Para el uso diario, las tareas automáticas se revisan y manejan principalmente desde el fondo. [El automóvil Tab](auto-trade-tab.md).

Si todavía eres nuevo en el producto, trata la IA como una capa de observación adicional primero, no como algo que debería decidir todo para ti.

## Los hechos que debes confirmar antes de la automatización

!!! warning "Do not skip this step"
    Antes de permitir la automatización, debe verificar manualmente:

    1. Las licencias son correctas.
    2. El camino de prueba es correcto.
    3. El símbolo y el tipo de mercado son correctos.
    4. Los pedidos manuales pueden ser de éxito.
    5. TP / SL realmente funciona en su entorno de intercambio objetivo.

## Orden de rollout

1. Modo de lectura: Comienza leyendo los datos del mercado.
2. Modo de sugerencia AI: Deja que la AI sugiera, pero no envíe mandamientos automáticos.
3. Automatización de pequeña escala en la red de prueba: sólo se ejecuta el bot en la red de prueba.
4. Pequeño rollote en vivo: comienza con el tamaño mínimo del capital.
5. El símbolo de escala y el capital sólo después de la estabilidad se demuestra.

## Consultoría de uso automático

- En el modo de capital fijo, tratando `positionSize` como el capital total de la estrategia, no como un tamaño infinito de comercio único.
- Cualquier panel de estadísticas es sólo una referencia. rellenos reales y PnL realizado siempre debe ser confirmado contra las respuestas de intercambio y la historia.
- Cuando los mercados se mueven violentamente, priorizar los registros de automatización cruzada contra la historia del pedido.

## Limitaciones cuando se conectan herramientas de AI externas

Si te conectas TradeArk Para OpenClaw, Claude Code, Codex, o cualquier otro flujo de trabajo local, tenga en cuenta este límite:

- Preferir almacenar credenciales dentro del ejecutivo local.
- Cuando sea posible, usar `account_id` En lugar de enviar las claves crudas en cada solicitud.
- Comenzar con las permisiones de lectura en el lado de la IA y expandir el acceso a escribir gradualmente.

Para el flujo completo de crear clientes nombrados, establecer el alcance de la cuenta, definir los límites pre-trade y entender las acciones del guardia, continúa con [Cortafuegos de riesgos de IA](ai-firewall.md).

Sólo cuando necesitas una integración de inteligencia artificial escrita o un flujo de trabajo de herramientas externos debe revisar [El apendice (Advanced)](../reference/api.md).
