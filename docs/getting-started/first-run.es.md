# Primer inicio

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/getting-started/first-run/)

El objetivo de este capítulo no es poner un pedido inmediatamente. Es para confirmar que el servicio local, la página, API, las cuentas y la conexión de testnet todos trabajan primero.

## 1. Verificar el servicio de salud

=== "PowerShell"

    ```powershell
    Invoke-WebRequest http://127.0.0.1:38182/health -UseBasicParsing
    ```

=== "Bash"

    ```bash
    curl -fsS http://127.0.0.1:38182/health
    ```

El resultado esperado es JSON Esto incluye `status: ok`.

## 2. Abre la UI

Abre esta URL en un navegador:

```text
http://127.0.0.1:38182/
```

En el marco del proyecto, la ruta `/` Es el punto de entrada principal del comercio local. `/health` Se utiliza para los controles de disponibilidad.

## 3. Véase qué modo de tiempo de trabajo está utilizando

Los dos modos comunes son:

- Windows Página de inicio: Comenzando con `Start TradeArk.cmd`.
- Instalar: administrado a través de comandos locales.

## 4. Hacer una primera verificación de lectura

Antes de comerciar, verifique tres categorías de datos sólo leídos primero:

1. Se pueden leer los equilibrios.
2. ¿Se pueden leer las posiciones?
3. Se puede devolver la historia del pedido o la historia de la posición.

La razón es simple: si las permisiones de cuenta, los ajustes de testnet, el tipo de cambio o la formatación del símbolo son errados, las APIs de lectura generalmente exponen el problema antes que el pedido.

## 5. Redes de gestión para acceso remoto

Si quieres acceder al UI desde otro dispositivo:

- Activado LinuxPermite el puerto `38182`.
- En los servidores de la nube, ver el grupo de seguridad y el firewall del sistema.
- Activado Windows Desktop, el acceso al navegador local sigue siendo la opción estándar y más sencilla.

Exemplos de acceso remoto URL:

```text
http://<server-ip>:38182/
```

## 6. Comando de servicio común

En las configuraciones basadas en el installer, los comando comunes son:

```bash
tradeark service status
tradeark service restart
tradeark service uninstall
```

Si el mandato no está en PAH, Linux y macOS Los usuarios pueden necesitar llamar al ejecutable directamente desde el directorio de instalación bajo su entorno de usuario.

## 7. Se recomienda la secuencia de primer curso

!!! tip "Safe order of operations"
    1. Confirmó que `/health` trabajando .
    2. Y abriendo la UI.
    3. Añade primero una cuenta de testnet.
    4. Verifique primero las APIs.
    5. Entonces, haga un mínimo de prueba.
    6. Sólo cambiar a comercio en vivo después de eso.

A continuación, continúa con [Añadir cuentas](../guides/add-account.md).
