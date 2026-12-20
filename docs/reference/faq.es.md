# FAQ

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/reference/faq/)

## 1. La página no se abrirá. ¿qué debo comprobar primero?

Verifique si el servicio local está en línea primero:

```bash
curl -fsS http://127.0.0.1:38182/health
```

Si el examen de salud falló, no comience culpando la página frontal.

## 2. ¿Por qué puedo abrir la página, pero el balance no lo lee?

Por lo general, primero debe comprobar estas categorías:

- El entorno de la cuenta es incorrecto, por ejemplo, una clave en vivo se configuró con `testnet=true`.
- Los datos de spot y swap no son los mismos.
- La clave de API no tiene suficientes permisos.
- A requerido `passphrase` No se llenó.

## 3. ¿Por qué es el Windows ¿Librar un ZIP en lugar de un installer?

El actual primario Windows El artefact es el ZIP portátil: `tradeark_windows_portable.zip`Sus ventajas son la simplicidad, no la dependencia de administración y el comportamiento directo extraído y conducido, que se ajusta a un navegador local.

Si quieres actualizar las instrucciones, vaya directamente a [Actualizados y mantenimiento](../guides/update-maintenance.md).

## 4. Dónde hace Windows ¿Después de la startup?

Por default se abre:

```text
http://127.0.0.1:38182/
```

## 5. ¿Por qué funciona la prueba, pero el comercio en vivo no funciona?

Porque muchos intercambios separan las redes de prueba y los entornos en vivo completamente: los hosts, las permisiones, las claves y los sistemas de cuenta son todos diferentes.

## 6. Cómo puede acceder a la página en una Linux ¿El servidor?

Dos condiciones deben ser verdaderas:

1. TradeArk Ya está escuchando y corriendo normalmente.
2. El firewall o el grupo de seguridad permite el puerto `38182`.

Entonces, el acceso con:

```text
http://<server-ip>:38182/
```

## 7. ¿Puede GitHub Pages ejecutar directamente el sitio web de todo el proyecto?

No. Las páginas de GitHub sólo pueden alojar un sitio de documentación estática. no puede ejecutar el fondo de este proyecto y no puede reemplazar al ejecutivo local.

## 8. Después de separar el sitio doces y el sitio principal, dónde debe descargar los enlaces en vivo?

La división recomendada es:

- GitHub Páginas alberga la documentación.
- Instalar los scripts, ZIPs, DMGs y Linux Las binarias permanecen en el área de descarga principal [Título: #Install](https://tradeark.ai/#install) En los lanzamientos de GitHub.
- Los doces sólo se refieren a las URL oficiales de descarga.

## 9. ¿Por qué mi TP/SL no funcionó como se esperaba?

Véase primero estos:

- ¿La posición ya existe?
- Si estás en el testnet.
- ¿El entorno de cambio actual apoya el modo TP / SL?
- ¿El lado del desencadenador y el precio son razonables?

En los flujos de trabajo de testnet, las limitaciones del lado de cambio son generalmente más fiables que el estado del botón de UI.

## 10. ¿Debo aprender el comercio manual primero o la automatización primero?

Manual primero, luego automática. al mínimo, completar este flujo una vez finalizado: leer los equilibrios -> Abre una posición -> Verificar las posiciones -> El T / S -> Cerrar la posición.Sólo después de eso debe dejar que el AI ejecute automáticamente.
