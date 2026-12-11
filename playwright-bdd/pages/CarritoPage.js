const { BasePage } = require('./BasePage');

class CarritoPage extends BasePage {
  constructor(page) {
    super(page);
    this.filas = page.locator('#tbodyid tr');
    this.total = page.locator('#totalp');
  }

  /** Abre el carrito esperando la respuesta del servicio que lo consulta. */
  async abrir(linkCarrito) {
    await Promise.all([
      this.page.waitForResponse((r) => r.url().endsWith('/viewcart')),
      linkCarrito.click(),
    ]);
  }

  filaProducto(nombre) {
    return this.filas.filter({ hasText: nombre });
  }

  precioProducto(nombre) {
    return this.filaProducto(nombre).locator('td').nth(2);
  }

  async eliminarProducto(nombre) {
    await Promise.all([
      this.page.waitForResponse((r) => r.url().endsWith('/deleteitem')),
      this.filaProducto(nombre).getByRole('link', { name: 'Delete' }).click(),
    ]);
  }
}

module.exports = { CarritoPage };
