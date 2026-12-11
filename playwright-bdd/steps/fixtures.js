/**
 * Fixtures: inyecta los Page Objects en los steps (POM) y un contexto
 * compartido (ctx) para pasar datos entre pasos del mismo escenario.
 */
const { test: base, createBdd } = require('playwright-bdd');
const { HomePage } = require('../pages/HomePage');
const { RegistroModal } = require('../pages/RegistroModal');
const { LoginModal } = require('../pages/LoginModal');
const { ProductoPage } = require('../pages/ProductoPage');
const { CarritoPage } = require('../pages/CarritoPage');

const test = base.extend({
  homePage: async ({ page }, use) => use(new HomePage(page)),
  registroModal: async ({ page }, use) => use(new RegistroModal(page)),
  loginModal: async ({ page }, use) => use(new LoginModal(page)),
  productoPage: async ({ page }, use) => use(new ProductoPage(page)),
  carritoPage: async ({ page }, use) => use(new CarritoPage(page)),
  ctx: async ({}, use) => use({}),
});

/**
 * Para generar evidencia de "screenshot en fallo": con FORZAR_FALLO=true
 * el valor esperado se altera y la validación falla a propósito.
 */
const esperado = (valor) =>
  process.env.FORZAR_FALLO === 'true' ? `${valor} [FALLO FORZADO]` : valor;

const { Given, When, Then } = createBdd(test);

module.exports = { test, Given, When, Then, esperado };
