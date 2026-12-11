/**
 * Página base: comportamiento común a todas las páginas (POM).
 */
class BasePage {
  constructor(page) {
    this.page = page;
  }

  /**
   * Ejecuta una acción que dispara un alert nativo del navegador,
   * lo acepta y devuelve el texto mostrado.
   */
  async aceptarAlerta(accion) {
    const [dialogo] = await Promise.all([this.page.waitForEvent('dialog'), accion()]);
    const mensaje = dialogo.message();
    await dialogo.accept();
    return mensaje;
  }
}

module.exports = { BasePage };
