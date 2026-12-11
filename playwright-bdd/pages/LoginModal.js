const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class LoginModal extends BasePage {
  constructor(page) {
    super(page);
    this.modal = page.locator('#logInModal');
    this.inputUsuario = page.locator('#loginusername');
    this.inputClave = page.locator('#loginpassword');
    this.btnIngresar = this.modal.getByRole('button', { name: 'Log in' });
  }

  async iniciarSesion(usuario, clave) {
    await expect(this.modal).toBeVisible();
    await this.inputUsuario.fill(usuario);
    await this.inputClave.fill(clave);
    // Espera la respuesta del servicio de login y la recarga de la página
    await Promise.all([
      this.page.waitForResponse((r) => r.url().endsWith('/login')),
      this.btnIngresar.click(),
    ]);
    await this.page.waitForLoadState('load');
  }
}

module.exports = { LoginModal };
