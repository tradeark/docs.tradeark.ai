# Cortafuegos de IA

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/guides/ai-firewall/)

TradeArk Incluye un firewall de riesgo local para OpenClaw, Codex, Claude CodeSu propósito es simple: dejar que la IA utilice la superficie de negociación local sin dar a la IA credenciales de intercambio crudo ilimitadas.

## Comienza en modo sencillo (de desarrollo)

Nuevos usuarios comienzan en modo simple. Utilice el modo de cambio en la parte superior derecha para abrir el editor completo. Su navegador recuerda su elección. Si su versión instalada todavía abre el editor original, salga a la siguiente sección.

1. Seleccion **Definición de Protección** y seleccione una cuenta de negociación.Tomando primero una cuenta de demostración.Para una configuración existente, seleccione **Gestión de Protección**.
2. Al menos una opción se puede **Definición de protección**.
    - **Límites de operación** Se puede aplicar a la **Asistente seleccionado**, **Todas las ordenes de cuenta**, o ambos. cuando ambas son seleccionadas, las órdenes de la AI deben cumplir ambos conjuntos de límites. el acceso a la AI comienza como una lectura única. los cuentas seleccionados juntos comparten las nuevas autorizaciones de la AI y las cuotas. TradeArk.
    - **Control de riesgos** soporta varias reglas. escoge una condición, duración y respuesta para cada Reglas estándar para alertas solo. Configure un canal de notificación para alertas externas.
3. Seleccion **Previsiones** para revisar las cuentas y los adicionales propuestos. Preview no envía pedidos. Confirmar cualquier acción y cuenta en vivo por separado antes de permitir protección.

**Protección** muestra una tarjeta por cuenta con sus permisos de inteligencia artificial, las verificaciones de pedido y las reglas de seguimiento. **Gestión de Protección** Para agregar acceso a la inteligencia artificial, añadir las reglas o abrir el editor completo. Los cambios en los permisos de la inteligencia artificial compartidos afectan a cada cuenta vinculada. **Ver actividad** muestra sólo la actividad de la cuenta y las aprobas pendentes.

Si usted tiene acceso a la AI, seleccione **Conectar a** Para verificar que el asistente está utilizando al cliente, envíe una consulta de lectura bajo esa identidad y ver el nombre del cliente y el tiempo en el log de la actividad. TradeArk.

## Encuentra los controles de firewall en el estudio

Seleccion **Cortafuegos de IA** En la parte superior. Use la navegación izquierda en las pantallas amplias o deslizarse por las carpetas en las pantallas más pequeñas. Seleccione un cliente o monitor para ver su política en el centro y actividad en la derecha.

| Tab | Tarea |
| --- | --- |
| Resumen | Verificar los clientes activados, controlar la salud, las solicitudes y bloques en 24 horas, las aprobación pendiente y las actividades recientes |
| Protección | Gestión de la protección por cuenta comercial, inicio de la actividad de la cuenta o revisión |
| Acceso IA | Seleccion **+** Para agregar a un cliente y limitar sus cuentas y acciones |
| Protección en tiempo real | Configure el guardar de la cuenta para seguir AI o usar su propio modo. **+** Para elegir una cuenta y intervalo de encuesta |
| Acciones | Revisa qué acciones una regla puede desencadenar |
| Registro de auditoría | Inspeccionar solicitudes por cliente |
| Blocos y Respuesta | Revisión de solicitudes bloqueadas y acciones de seguimiento |

!!! warning "Check the active mode"
    En el desarrollo de la construcción, **sencillo** y **Avanzado** El control debajo de la navegación establece el modo de firewall.La revisión indica cuando la historia de auditoría disponible limita las estadísticas.

    En el desarrollo, la modulación avanzada ofrece tres opciones. **Observación** Los partidos políticos, **fortalecer** bloquear las violaciones y **Desactivado** interrumpe tanto las políticas de inteligencia artificial como el monitorización del cuenta. El switch conserva los congeladores existentes y no cambia la cuenta de cambio entre la demostración y el vivo. Los monitores de cuenta configurados independientemente vuelven a su propio modo cuando se reactivan.

    Los cambios de modo se guardan automáticamente después de cualquier confirmación solicitada.Save pending rule edits first.En versiones anteriores, habilite el firewall, seleccione **El bloqueo (Block )** y clic **Salva los firewall**Verifique primero una cuenta de demostración.

## El desarrollo de las protecciones

!!! warning "Version and scope"
    Estas características requieren un cliente y servicio actualizados.Publicando este guía no actualiza su instalación.Save y recharge sus configuraciones en una cuenta de demostración primero.

- **Modos**El monitor heredará el modo global a menos que lo sobrecoge. Observe los registros de las encuestas sin cancelar pedidos, cerrar posiciones o congelar cuentas. En Execución, los presupuestos de la cuenta están activados para cubrir pedidos enviados por TradeArk por clientes de API, AI, copias de negociación y bots. las órdenes enviadas directamente a un intercambio están fuera de este portal.
- **presupuesto**. Define límites nocionales diarias, límites de carga y duplicado, reduce el modo o un requisito de frescura. Los límites diarios utilizan UTC y se estima nocional en la presentación. Rejeciones rechazadas o temporadas pueden consumir capacidad.
- **Los datos y los errores**Drawdown utiliza el pico registrado de la cuota estimada, calculado desde USD, USDT y los saldos USDC más derivados no realizados P&L. Los depósitos y las retirada afectan a esta estimación. los datos perdidos interrumpen condiciones sostenidas.
- **Aprobación y alcance**. Aprobar dentro de cinco minutos. el siguiente monitor pasa verifica las condiciones de nuevo. reiniciar los aplazamientos pendentes. un cierre de posición única requiere un símbolo y lado indiscutible. un cierre de cuenta puede afectar a cada posición de cambio. Verificar fallos parciales y temporadas en el intercambio antes de retrasar.
- **Protección necesaria**Un precio de desencadenamiento no establece la cobertura TP/SL adjunta. una regla de protección obligatoria bloquea las swaps cuando la interfaz de pedido no puede verificar la protección requerida.

## Lo que protege el firewall

El firewall se sitúa entre un cliente de inteligencia artificial y intercambian acciones escritas como:

- Poner una orden
- Cancelación de una orden
- Cancelar todos los pedidos
- Closado Posiciones
- Modificación de la margen o el modo

Las lecturas normales como los equilibrios, las posiciones, la historia, los símbolos y los datos de mercado pueden permanecer en la misma máquina local que antes.

## Los dos plazas

TradeArk Utilizar dos placas en lugar de una:

### 1. La política de pre-trado

Antes de que se envíe una solicitud escrita al intercambio, TradeArk Puede evaluar:

- que se salve las cuentas al cliente AI se permite tocar
- ¿Qué rutas están permitidas
- ¿Qué símbolos o tipos de mercado se permiten?
- Levante de techo
- Max cantidad o max nocional
- Los límites diarios o de los

Si la solicitud no está disponible, se bloquea localmente antes de que el intercambio lo ve.

### 2. Página de inicio de la vigilancia

Una vez que existe una exposición, una segunda capa local puede seguir los equilibrios, las órdenes abiertas y las posiciones.

- Alimentación alerta
- Anular las órdenes abiertas
- Exposición de swap
- Congelar al cliente
- Congelar la cuenta afectada

Esto significa que el firewall no solo se trata de bloquear las malas solicitudes en la frente. también puede reaccionar cuando un flujo de trabajo aceptado comenzará a girar en territorio inseguro.

## Tipo de flujo

Si quieres conectar una herramienta local de inteligencia externa, la orden de rollout más segura es:

1. Crea un cliente llamado AI en el UI local.
2. Conexiéndolo sólo a las cuentas que se ahorran que el flujo de trabajo debe utilizar.
3. Mantenga el alcance estrecho en primer lugar.
4. Establecer límites de carga, cantidad, noción y frecuencia antes de permitir los escritos.
5. Generar las instrucciones de pronto para pasar o cliente del UI.
6. Comienza con el comportamiento de lectura o testnet primero.
7. Solo permite escribir rutas reales después de que el camino completo sea validado.

## ¿Qué operadores deben comprobar

Antes de confiar en un flujo de trabajo AI con escritores en vivo, confirme:

- El objetivo es la cuenta correcta
- El tipo de mercado y el alcance del símbolo son correctos
- Las permisiones de cambio se ajustan al flujo de trabajo previsto
- Los pedidos manuales ya logran en el mismo entorno
- El comportamiento de TP/SL se ha verificado en esa configuración exacta
- Las acciones de la guardia se entienden antes del primer curso en vivo

## Fronteras importantes

El firewall mejora el control, pero no sustituye el juicio del operador.

- No convierte una mala estrategia en una buena.
- No corregirá una cuenta de cambio con permiso demasiado amplio.
- No supone la necesidad de validación de testnet.
- No debe ser tratado como permiso para escapar de un rollo pequeño.

## Guía práctica

- Preferimos `account_id` y guardar cuentas locales en lugar de enviar las claves crudas en cada solicitud.
- Utilice un cliente llamado AI por flujo de trabajo, bot o operador en lugar de compartir un token en todo.
- Rotar o revocar rápidamente al cliente cuando un flujo de trabajo cambia su propiedad o propósito.
- Si un flujo de trabajo sólo necesita análisis, mantenga lo leído y no exponga rutas escritas en absoluto.

## Dónde continuar

- Para el modelo de instalación, continúa con [El Centro de Modelos](ai-model-center.md).
- Para el mapa de la parte, continúa con [Bottom-Right Analiza de la](ai-chart-analysis.md).
- Para los detalles de la integración y el comportamiento de ruta, continúa con [El apendice (Advanced)](../reference/api.md).
