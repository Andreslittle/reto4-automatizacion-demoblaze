const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class ProductoPage extends BasePage {
  constructor(page) {
    super(page);
    this.nombre = page.locator('#tbodyid .name');
    this.precio = page.locator('#tbodyid .price-container');
    this.btnAgregar = page.getByRole('link', { name: 'Add to cart' });
  }

  async validarProducto(nombre) {
    await expect(this.nombre).toHaveText(nombre);
  }

  /** Agrega el producto al carrito y devuelve el texto de la alerta. */
  async agregarAlCarrito() {
    const respuesta = this.page.waitForResponse((r) => r.url().endsWith('/addtocart'));
    const mensaje = await this.aceptarAlerta(() => this.btnAgregar.click());
    await respuesta;
    return mensaje;
  }
}

module.exports = { ProductoPage };
