const { expect } = require('@playwright/test');
const { When, Then, esperado } = require('./fixtures');

When('el usuario agrega el producto {string} al carrito', async ({ homePage, productoPage, ctx }, producto) => {
  await homePage.abrirProducto(producto);
  await productoPage.validarProducto(producto);
  ctx.alerta = await productoPage.agregarAlCarrito();
});

Then('el sistema confirma la acción con la alerta {string}', async ({ ctx }, mensaje) => {
  expect(ctx.alerta).toContain(mensaje);
});

Then('el carrito contiene el producto {string} con precio {string}', async ({ homePage, carritoPage }, producto, precio) => {
  await carritoPage.abrir(homePage.linkCarrito);
  await expect(carritoPage.filaProducto(producto)).toHaveCount(1);
  await expect(carritoPage.precioProducto(producto)).toHaveText(esperado(precio));
  await expect(carritoPage.total).toHaveText(precio);
});

When('el usuario elimina el producto {string} del carrito', async ({ carritoPage }, producto) => {
  await carritoPage.eliminarProducto(producto);
});

Then('el carrito queda vacío', async ({ carritoPage }) => {
  await expect(carritoPage.filas).toHaveCount(0);
});
