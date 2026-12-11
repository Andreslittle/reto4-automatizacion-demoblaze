// Demoblaze lanza excepciones JS propias (p. ej. del reproductor de video)
// que no afectan los flujos probados: se ignoran para no generar falsos fallos.
Cypress.on('uncaught:exception', () => false);
