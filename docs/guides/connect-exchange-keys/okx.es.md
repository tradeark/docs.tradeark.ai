# OKX

> Traducción automática. Consulta el original en inglés antes de operar. [English](https://docs.tradeark.ai/guides/connect-exchange-keys/okx/)

Utilice esta página para crear una OKX El fuego de la clave TradeArk.

Si ya no tienes una OKX Encuentra tu cuenta primero:

[OKX Enlaces de registro](https://www.okx.com/join/TradeArk)

Abre el OKX Página de API aquí:

`https://www.okx.com/account/my-api/batch-add`

## Crea la clave

1. Sigue en OKX y abrir la página de creación de API.
2. Rellena los campos necesarios para crear la clave API.

![OKX API creation form](../../assets/exchange-api/okx-create-form.png)

3. Para el campo IP, sólo escriba una lista blanca si realmente tiene un entorno IP fijo como un servidor. Si normalmente trabaja detrás de cambiar IP residencial o VPNs, no bloquee la llave a una dirección inestable.
4. No permita la autorización de retirada. Complete el requisito 2FA o verificación por correo electrónico para completar la creación.

![OKX created API key](../../assets/exchange-api/okx-created-keys.png)

!!! warning "Copy the credentials immediately"
    La clave de API y el secreto mostrado por el intercambio son credenciales sensibles. no comparte las capturas de pantalla, no las coloca en herramientas de chat inseguras, y no las deja expuestas a la pantalla más tiempo que sea necesario.

Una vez que se crea la clave, continúa [Añade las claves a TradeArk](tradeark.md).
