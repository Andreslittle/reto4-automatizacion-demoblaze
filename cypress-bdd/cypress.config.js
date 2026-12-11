const { defineConfig } = require('cypress');
const createBundler = require('@bahmutov/cypress-esbuild-preprocessor');
const { addCucumberPreprocessorPlugin } = require('@badeball/cypress-cucumber-preprocessor');
const { createEsbuildPlugin } = require('@badeball/cypress-cucumber-preprocessor/esbuild');

module.exports = defineConfig({
  // Variable pública para la demostración de fallos (FORZAR_FALLO=true)
  expose: { FORZAR_FALLO: process.env.FORZAR_FALLO === 'true' },
  e2e: {
    baseUrl: 'https://www.demoblaze.com',
    specPattern: 'cypress/e2e/features/**/*.feature',
    supportFile: 'cypress/support/e2e.js',
    viewportWidth: 1366,
    viewportHeight: 768,
    // Demoblaze puede tardar en responder
    defaultCommandTimeout: 30000,
    requestTimeout: 30000,
    responseTimeout: 45000,
    pageLoadTimeout: 90000,
    // Evidencias
    screenshotOnRunFailure: true,
    screenshotsFolder: 'reports/screenshots',
    video: false,
    reporter: 'junit',
    reporterOptions: { mochaFile: 'reports/junit/resultados-cypress-[hash].xml' },
    async setupNodeEvents(on, config) {
      await addCucumberPreprocessorPlugin(on, config);
      on('file:preprocessor', createBundler({ plugins: [createEsbuildPlugin(config)] }));
      return config;
    },
  },
});
