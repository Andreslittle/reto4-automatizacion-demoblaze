const { Given } = require('./fixtures');

Given('que el usuario se encuentra en la página principal de Demoblaze', async ({ homePage }) => {
  await homePage.abrir();
});
