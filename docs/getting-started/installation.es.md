# Instalación

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/getting-started/installation/)

Este capítulo explica cómo instalar TradeArk en su máquina o servidor local, y cómo confirmar que el paquete, método de inicio y URL de acceso se ajustan al comportamiento actual del producto.

Si quieres elegir el lugar actual Windows El ZIP, macOS DMG, o instalar el script primero, abrir el [Sitio web oficial de la zona](https://tradeark.ai/#install).

## Antes de instalar

- Prepara las credenciales de testnet o papel primero. no comience con una cuenta en vivo el día uno.
- Si estás en WindowsLa opción más fácil es el paquete ZIP portátil.
- Si estás en Linux o macOSLa opción más fácil es el script de instalar una línea.

## Metodología de instalación

=== "Windows"

    El paquete recomendado actualmente es [tradeark_windows_portable.Zip](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip).

    Los pasos:

    1. Descargar y extraer [tradeark_windows_portable.Zip](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip).
    2. Abre el paquete extraído.
    3. Corre `Start TradeArk.cmd`.
    4. El programa intentará comenzar `TradeArk.exe` en el fondo y luego abrir el navegador local.

    Acceso a la URL:

    ```text
    http://127.0.0.1:38182/
    ```

    Si prefieren un script `%LOCALAPPDATA%`Usar el:

    ```powershell
    Invoke-WebRequest -Uri https://tradeark.ai/install.ps1 -OutFile install.ps1
    powershell -ExecutionPolicy Bypass -File .\install.ps1 -Yes
    ```

    El Windows El paquete portátil actualmente se lleva a cabo en el espacio de usuario, no requiere privilegios de administrador y no crea automáticamente una entrada de inicio automático a nivel del sistema.

=== "macOS"

    Los elementos de lanzamiento primario son habitualmente:

    ```text
    tradeark-macos-arm64.dmg
    tradeark-macos-amd64.dmg
    ```

    Elegir el matching macOS Descargar de la [Sitio web oficial de la zona](https://tradeark.ai/#install).

    Para los usuarios de escritorio, el flujo recomendado es:

    1. Descargar el `.dmg` Esto se ajusta a su arquitectura de CPU.
    2. Descarga la app `/Applications`.
    3. Abre el navegador de la icona de la barra del menú después del primer lanzamiento.
    4. Utilice acciones de menú como el reinicio del servicio o la instalación del servicio cuando sea necesario.

    Si necesita una línea de comando o instalación inesperada:

    ```bash
    curl -fsSL https://tradeark.ai/install.sh | bash -s -- --non-interactive --skip-credentials --install-service
    ```

=== "Linux"

    El actual recomendado Linux El método es el instalar una línea:

    También puedes comenzar con el [Sitio web oficial de la zona](https://tradeark.ai/#install) y utilizar la misma entrada de instalar.

    ```bash
    curl -fsSL https://tradeark.ai/install.sh | bash -s -- --non-interactive --skip-credentials --install-service
    ```

    El instalador intentará:

    1. Descarga el correcto ejecutable para la arquitectura actual.
    2. Instalarlo en un sistema o directorio de usuario.
    3. Configure el servicio local.
    4. Comienza el servicio de forma automática en el entorno actual del usuario.

    Después de la instalación, el URL de acceso local sigue siendo:

    ```text
    http://127.0.0.1:38182/
    ```

## Lo primero que hacer después de la instalación

No pongas una orden inmediatamente después de la instalación. comience con estos controles:

1. abierto `http://127.0.0.1:38182/` Asegúrese de que la página se carga.
2. llamadas `GET /health` Para confirmar que el servicio está en línea.
3. Utilice sólo las cuentas de testnet para verificar una lectura balance y una lectura de posiciones.
4. Y luego continúa con [Primer inicio](first-run.md) y [Añadir cuentas](../guides/add-account.md).
