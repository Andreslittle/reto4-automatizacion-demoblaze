const { expect } = require('@playwright/test');
const { Given, When, Then, esperado } = require('./fixtures');

Given('existe un usuario registrado con la contraseña {string}', async ({ homePage, registroModal, ctx }, clave) => {
  ctx.usuario = `reto4_${Date.now()}`;
  ctx.clave = clave;
  await homePage.abrirRegistro();
  const alerta = await registroModal.registrar(ctx.usuario, ctx.clave);
  expect(alerta).toBe('Sign up successful.');
});

When('el usuario inicia sesión con sus credenciales', async ({ homePage, loginModal, ctx }) => {
  await homePage.abrirLogin();
  await loginModal.iniciarSesion(ctx.usuario, ctx.clave);
});

Then('la barra de navegación muestra el mensaje de bienvenida con su nombre de usuario', async ({ homePage, ctx }) => {
  await expect(homePage.usuarioLogueado).toHaveText(esperado(`Welcome ${ctx.usuario}`));
});

Then('la opción {string} está disponible', async ({ homePage }, opcion) => {
  await expect(homePage.linkLogout).toBeVisible();
  await expect(homePage.linkLogout).toHaveText(opcion);
});
