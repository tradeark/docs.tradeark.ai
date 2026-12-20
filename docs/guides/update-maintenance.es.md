# Actualizaciones y mantenimiento

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/guides/update-maintenance/)

Este artículo está destinado a los usuarios que ya tienen TradeArk Se centra en tres cuestiones prácticas:

1. Cómo confirmar que el servicio está vivo
2. Cómo reiniciar o recuperarlo
3. Cómo actualizar a una versión más nueva

Si necesita encontrar la entrada de descarga pública actual, abre el [Sitio web oficial de la zona](https://tradeark.ai/#install).

## Lo que debes comprobar primero en el mantenimiento diario

El punto final de la salud es siempre el primer examen:

```bash
curl -fsS http://127.0.0.1:38182/health
```

Si esta verificación falló, no comience con los botones de página. confirmar el proceso, servicio y puerto primero.

## Acciones de mantenimiento comunes

### Verificar el estado de servicio

```bash
tradeark service status
```

### Repara el servicio

```bash
tradeark service restart
```

### Desinstalar el servicio

```bash
tradeark service uninstall
```

Si no está utilizando el modo de servicio y se está corriendo el programa directamente en el antegrado, la mantenimiento generalmente significa:

1. Detener el viejo proceso
2. Comienza de nuevo el programa
3. Verificar `/health` Una vez más

## Windows El método actual

El actual primario Windows El artefact es [tradeark_windows_portable.Zip](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip).

El PowerShell La instalación de los asistentes en el proyecto actual será:

1. Descarga el último ZIP
2. Extraerlo a la Directora de Objetivos
3. Describe los archivos existentes con `-Force`

El más seguro Windows El método de actualización es uno de estos:

### Método 1: Descarga el ZIP más reciente y escriba el directorio antiguo

Los pasos:

1. Deja de correr actualmente `TradeArk.exe`
2. Descarga el nuevo [tradeark_windows_portable.Zip](https://tradeark.ai/releases/latest/tradeark_windows_portable.zip)
3. Extraer y escribir el viejo directorio
4. Corre `Start TradeArk.cmd` De nuevo

### Método 2: Repita el guión de instalación

```powershell
Invoke-WebRequest -Uri https://tradeark.ai/install.ps1 -OutFile install.ps1
powershell -ExecutionPolicy Bypass -File .\install.ps1 -Yes
```

Si sólo quieres detener el proceso portátil, puedes correr:

```text
Stop TradeArk.cmd
```

## Linux / macOS El método actual

El script de instalación re-distrugue o sustituye el binario objetivo, por lo que el flujo de actualización más directo es generalmente para ejecutar el script de instalar. [Sitio web oficial de la zona](https://tradeark.ai/#install):

```bash
curl -fsSL https://tradeark.ai/install.sh | bash -s -- --non-interactive --skip-credentials --install-service
```

Después de esto, confirman:

```bash
tradeark service status
curl -fsS http://127.0.0.1:38182/health
```

## ¿Qué hacer después de cada actualización?

Después de cada actualización, haga al menos estos 5 controles:

1. ¿Y si `/health` Aún funciona
2. Si el UI se abre
3. Si la lista de cuentas está presente
4. ¿Se pueden leer las posiciones y los equilibrios?
5. ¿Puede la prueba completar una orden mínima y una acción de limpieza?

## Estrategias de mantenimiento comunes

### Usuarios normales

- Windows• Sobreescribir con el ZIP más reciente
- Linux / macOS• Re-render el script de instalación
- Después de una actualización, priorice la validación solo
