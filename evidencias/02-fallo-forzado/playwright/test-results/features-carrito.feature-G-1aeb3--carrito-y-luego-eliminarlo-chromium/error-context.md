# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features/carrito.feature.spec.js >> Gestión del carrito de compras >> Agregar un producto al carrito y luego eliminarlo
- Location: .features-gen/features/carrito.feature.spec.js:6:3

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  locator('#tbodyid tr').filter({ hasText: 'Samsung galaxy s6' }).locator('td').nth(2)
Expected: "360 [FALLO FORZADO]"
Received: "360"
Timeout:  30000ms

Call log:
  - Expect "toHaveText" locator('#tbodyid tr').filter({ hasText: 'Samsung galaxy s6' }).locator('td').nth(2) with timeout 30000ms
  - waiting for locator('#tbodyid tr').filter({ hasText: 'Samsung galaxy s6' }).locator('td').nth(2)
    64 × locator resolved to <td>360</td>
       - unexpected value "360"

```

```yaml
- cell "360"
```

# Test source

```ts
  1  | const { expect } = require('@playwright/test');
  2  | const { When, Then, esperado } = require('./fixtures');
  3  | 
  4  | When('el usuario agrega el producto {string} al carrito', async ({ homePage, productoPage, ctx }, producto) => {
  5  |   await homePage.abrirProducto(producto);
  6  |   await productoPage.validarProducto(producto);
  7  |   ctx.alerta = await productoPage.agregarAlCarrito();
  8  | });
  9  | 
  10 | Then('el sistema confirma la acción con la alerta {string}', async ({ ctx }, mensaje) => {
  11 |   expect(ctx.alerta).toContain(mensaje);
  12 | });
  13 | 
  14 | Then('el carrito contiene el producto {string} con precio {string}', async ({ homePage, carritoPage }, producto, precio) => {
  15 |   await carritoPage.abrir(homePage.linkCarrito);
  16 |   await expect(carritoPage.filaProducto(producto)).toHaveCount(1);
> 17 |   await expect(carritoPage.precioProducto(producto)).toHaveText(esperado(precio));
     |                                                      ^ Error: expect(locator).toHaveText(expected) failed
  18 |   await expect(carritoPage.total).toHaveText(precio);
  19 | });
  20 | 
  21 | When('el usuario elimina el producto {string} del carrito', async ({ carritoPage }, producto) => {
  22 |   await carritoPage.eliminarProducto(producto);
  23 | });
  24 | 
  25 | Then('el carrito queda vacío', async ({ carritoPage }) => {
  26 |   await expect(carritoPage.filas).toHaveCount(0);
  27 | });
  28 | 
```