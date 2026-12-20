# Añadir cuentas

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/guides/add-account/)

Esta página se centra en una sola cosa: cómo conectar una cuenta a través de la UI y confirmar que puede leer balances, leer posiciones y pasar un test de conexión.

![Account center](../assets/ui/en/account-modal.png)

## ¿Dónde entrar en este flujo

1. Abre el UI local.
2. Clic en el `Accounts` Botón en la zona superior derecha.
3. En la ventana de gestión, haga clic `Add Account`.

Si quieres una explicación de campo por campo de los botones y formular en esa ventana, leer [Centro de Cuentas](account-center.md) Primero de

Si es tu primer intento, añadir sólo una cuenta de testnet es suficiente.

## Intercambios y diferencias de campo

| Exchange | Requisitos `passphrase` | Notas |
| --- | --- | --- |
| OKX | Sí | Es mejor validar la conectividad en el comercio simulado primero |
| Binance | No | Spot testnet y futures testnet son sistemas separados |
| Bybit | No | Demo / Testnet se apoya |
| Bitget | Sí | Las cuentas de UTA son las mejores en el momento |
| Gate.io | No | Los puntos y los intercambios pueden comportarse como si compartieran una piscina |

## Recomendaciones antes de crear las claves API

- No permita la retirada.
- Sólo se otorgan las licencias mínimas necesarias.
- Preferir testnet o ambientes de demostración para la primera conexión.
- Si un intercambio utiliza diferentes credenciales de prueba para el spot y el swap, no los mezcla.

## Añadir una cuenta en el UI

Flujo recomendado:

1. Entrar en la UI local.
2. Clic en `Accounts` En la parte superior.
3. Clic en `Add Account` En el Modal.
4. Seleccione el intercambio.
5. Encuentro en `API Key` y `Secret Key`.
6. Por `OKX` o `Bitget`También envuelve `Passphrase`.
7. Seleccione si la cuenta es en vivo o testnet.
8. Después de ahorrar, ejecutar primero un test de conexión.

## Lo que hacer inmediatamente después de añadirlo

No pongas una orden inmediatamente después de ahorrar. ver estas tres cosas primero:

1. Si la etiqueta de cuenta muestra correctamente en vivo o testnet.
2. ¿Puede la página de balanza leer los datos?
3. Ya sea la historia de posiciones, el historial de pedido o el historial de posición pueden devolver los datos.

Si todos los tres son normales, proceda a la negociación manual.

## Batch prueba todas las cuentas

La ventana de la cuenta proporciona un `Test All` acción, que es útil en estas situaciones:

- Sólo importó cuentas de varios intercambios.
- No sabes cuáles son los que están vivos y cuáles son las pruebas.
- Usted ha actualizado una clave de API y quiere re-check todo juntos.

Antes de hacer un test, asegúrese de que las permisiones API de esas cuentas son correctas.

## Cómo pensar en el testnet versus vivo

En el marco de las convenciones actuales:

- Las cuentas marcadas como `testnet` Se debe utilizar primero para la validación y práctica.
- Las cuentas marcadas como `live` Sólo debe ser utilizado después de que ya haya confirmado el flujo de trabajo.

!!! warning "Do not assume one credential set covers every environment"
    Algunos intercambian el testnet de punto dividido, el testnet de cambio y el acceso API en vivo a sistemas de credencia separados. Cada vez que un API de lectura informa de un error de permiso, ver si el entorno y la clave realmente coinciden antes de asumir que el producto es erróneo.

## Checklist después de agregar una cuenta

Después de agregar una cuenta, completar al menos estos tres cheques:

1. Leer los equilibrios.
2. Leer las posiciones.
3. Leer historia de la orden o historia de la posición.

Una vez que los tres logren, continúa [Comercio manual](manual-trading.md).

Si más tarde necesita acceso encriptado a las cuentas salvas, va a [El apendice (Advanced)](../reference/api.md).
