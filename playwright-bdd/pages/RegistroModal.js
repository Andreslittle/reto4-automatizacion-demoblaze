const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class RegistroModal extends BasePage {
  constructor(page) {
    super(page);
    this.modal = page.locator('#signInModal');
    this.inputUsuario = page.locator('#sign-username');
    this.inputClave = page.locator('#sign-password');
    this.btnRegistrar = this.modal.getByRole('button', { name: 'Sign up' });
  }

  /** Registra el usuario y devuelve el texto de la alerta de respuesta. */
  async registrar(usuario, clave) {
    await expect(this.modal).toBeVisible();
    await this.inputUsuario.fill(usuario);
    await this.inputClave.fill(clave);
    const mensaje = await this.aceptarAlerta(() => this.btnRegistrar.click());
    await expect(this.modal).toBeHidden();
    return mensaje;
  }
}

module.exports = { RegistroModal };
