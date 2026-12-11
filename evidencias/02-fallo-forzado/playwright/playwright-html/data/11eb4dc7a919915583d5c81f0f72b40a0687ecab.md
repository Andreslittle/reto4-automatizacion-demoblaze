# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features/login.feature.spec.js >> Inicio de sesión en Demoblaze >> Inicio de sesión exitoso con un usuario recién registrado
- Location: .features-gen/features/login.feature.spec.js:6:3

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  locator('#nameofuser')
Expected: "Welcome reto4_1796949322236 [FALLO FORZADO]"
Received: "Welcome reto4_1796949322236"
Timeout:  30000ms

Call log:
  - Expect "toHaveText" locator('#nameofuser') with timeout 30000ms
  - waiting for locator('#nameofuser')
    - waiting for "https://www.demoblaze.com/index.html" navigation to finish...
    - navigated to "https://www.demoblaze.com/index.html"
    5 × locator resolved to <a href="#" id="nameofuser" class="nav-link"></a>
      - unexpected value ""
    58 × locator resolved to <a href="#" id="nameofuser" class="nav-link">Welcome reto4_1796949322236</a>
       - unexpected value "Welcome reto4_1796949322236"

```

```yaml
- link "Welcome reto4_1796949322236":
  - /url: "#"
```

# Test source

```ts
  1  | const { expect } = require('@playwright/test');
  2  | const { Given, When, Then, esperado } = require('./fixtures');
  3  | 
  4  | Given('existe un usuario registrado con la contraseña {string}', async ({ homePage, registroModal, ctx }, clave) => {
  5  |   ctx.usuario = `reto4_${Date.now()}`;
  6  |   ctx.clave = clave;
  7  |   await homePage.abrirRegistro();
  8  |   const alerta = await registroModal.registrar(ctx.usuario, ctx.clave);
  9  |   expect(alerta).toBe('Sign up successful.');
  10 | });
  11 | 
  12 | When('el usuario inicia sesión con sus credenciales', async ({ homePage, loginModal, ctx }) => {
  13 |   await homePage.abrirLogin();
  14 |   await loginModal.iniciarSesion(ctx.usuario, ctx.clave);
  15 | });
  16 | 
  17 | Then('la barra de navegación muestra el mensaje de bienvenida con su nombre de usuario', async ({ homePage, ctx }) => {
> 18 |   await expect(homePage.usuarioLogueado).toHaveText(esperado(`Welcome ${ctx.usuario}`));
     |                                          ^ Error: expect(locator).toHaveText(expected) failed
  19 | });
  20 | 
  21 | Then('la opción {string} está disponible', async ({ homePage }, opcion) => {
  22 |   await expect(homePage.linkLogout).toBeVisible();
  23 |   await expect(homePage.linkLogout).toHaveText(opcion);
  24 | });
  25 | 
```