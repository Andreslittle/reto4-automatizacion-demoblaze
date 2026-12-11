const { defineConfig, devices } = require('@playwright/test');
const { defineBddConfig, cucumberReporter } = require('playwright-bdd');

// Genera los specs de Playwright a partir de los .feature (BDD / Gherkin)
const testDir = defineBddConfig({
  features: 'features/*.feature',
  steps: 'steps/*.js',
});

module.exports = defineConfig({
  testDir,
  timeout: 120_000,
  expect: { timeout: 30_000 }, // Demoblaze puede tardar en responder
  fullyParallel: false,
  workers: 1,
  retries: 0,
  outputDir: 'reports/test-results', // screenshots, videos y traces de los fallos
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/playwright-html', open: 'never' }],
    ['junit', { outputFile: 'reports/junit/resultados-playwright.xml' }],
    cucumberReporter('html', { outputFile: 'reports/cucumber/reporte-cucumber.html' }),
    cucumberReporter('json', { outputFile: 'reports/cucumber/reporte-cucumber.json' }),
  ],
  use: {
    baseURL: 'https://www.demoblaze.com',
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    // El trace es pesado: se conserva solo en CI (Jenkins) para depurar fallos
    trace: process.env.CI ? 'retain-on-failure' : 'off',
    actionTimeout: 20_000,
    navigationTimeout: 45_000,
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
