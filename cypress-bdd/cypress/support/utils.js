/**
 * Para generar evidencia de "screenshot en fallo": con FORZAR_FALLO=true
 * el valor esperado se altera y la validación falla a propósito.
 */
export const fallar = () => Cypress.expose('FORZAR_FALLO') === true;
export const esperado = (valor) => (fallar() ? `${valor} [FALLO FORZADO]` : valor);
