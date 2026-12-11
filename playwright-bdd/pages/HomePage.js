const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.linkRegistro = page.locator('#signin2');
    this.linkLogin = page.locator('#login2');
    this.linkLogout = page.locator('#logout2');
    this.linkCarrito = page.locator('#cartur');
    this.usuarioLogueado = page.locator('#nameofuser');
    this.titulosProductos = page.locator('#tbodyid .card-title a');
  }

  async abrir() {
    await this.page.goto('/index.html');
    await expect(this.titulosProductos.first()).toBeVisible();
  }

  async abrirRegistro() {
    await this.linkRegistro.click();
  }

  async abrirLogin() {
    await this.linkLogin.click();
  }

  async abrirProducto(nombre) {
    await this.titulosProductos.getByText(nombre, { exact: true }).click();
  }
}

module.exports = { HomePage };
