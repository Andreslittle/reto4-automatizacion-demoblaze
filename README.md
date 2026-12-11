# Reto 4: Automatización E2E de la página web Demoblaze

Estrategia de automatización E2E sobre https://www.demoblaze.com con **BDD (Gherkin)**, **Page Object Model**, **dos herramientas** (Playwright y Cypress) e integración continua en **Jenkins**.

| Tarea del reto | Entregable |
|----------------|------------|
| Creación de escenarios BDD | [docs/ESCENARIOS_BDD.md](docs/ESCENARIOS_BDD.md): 4 escenarios Given/When/Then |
| Automatización, herramienta 1 | [playwright-bdd/](playwright-bdd/): Playwright + playwright-bdd, 2 escenarios (Login, Carrito) |
| Automatización, herramienta 2 | [cypress-bdd/](cypress-bdd/): Cypress + cucumber-preprocessor, 2 escenarios (Categorías, Compra) |
| Evidencias | Reportes HTML/JSON/JUnit automáticos y screenshots en fallos: [evidencias/](evidencias/) |
| Jenkins | [Jenkinsfile](Jenkinsfile) versionado con un stage por herramienta, y [jenkins/](jenkins/) para levantar Jenkins local |

## Estructura

```
├── Jenkinsfile                      # Pipeline CI (stage Playwright + stage Cypress)
├── docs/ESCENARIOS_BDD.md           # Los 4 escenarios Gherkin
├── playwright-bdd/                  # HERRAMIENTA 1
│   ├── features/                    #   login.feature, carrito.feature
│   ├── pages/                       #   POM: HomePage, RegistroModal, LoginModal, ProductoPage, CarritoPage
│   ├── steps/                       #   fixtures (inyección de POM) + step definitions
│   └── playwright.config.js         #   reportes + screenshot/video en fallos
├── cypress-bdd/                     # HERRAMIENTA 2
│   ├── cypress/e2e/features/        #   categorias.feature, compra.feature
│   ├── cypress/pages/               #   POM: HomePage, ProductoPage, CarritoPage
│   ├── cypress/support/step_definitions/
│   ├── .cypress-cucumber-preprocessorrc.json   # reportes Cucumber HTML/JSON
│   └── cypress.config.js            #   screenshots en fallos + JUnit
├── jenkins/                         # Jenkins local en Docker (opcional)
└── evidencias/                      # Resultados de ejecuciones reales
    ├── 01-ejecucion-exitosa/        #   4/4 escenarios OK
    ├── 02-fallo-forzado/            #   fallos provocados: screenshots en fallos
    └── 03-jenkins/                  #   capturas del pipeline en Jenkins
```

## Requisitos

- Node.js 20 o superior y npm
- Acceso a internet (el sitio bajo prueba es público)

## Ejecución local

```bash
# Herramienta 1: Playwright
cd playwright-bdd
npm ci
npx playwright install chromium
npm test                 # genera specs desde los .feature (bddgen) y ejecuta
npm run report           # abre el reporte HTML de Playwright

# Herramienta 2: Cypress
cd cypress-bdd
npm ci
npm test                 # cypress run (headless, Electron)
npm run open             # modo interactivo
```

### Demostración de screenshots en fallos

Ambos proyectos aceptan `FORZAR_FALLO=true`, que altera a propósito un valor esperado para que la validación falle y se capture la evidencia:

```bash
npm run test:fallo
```

## Evidencias que se generan automáticamente

| | Playwright | Cypress |
|--|-----------|---------|
| Reporte HTML | `reports/playwright-html/index.html` | — |
| Reporte Cucumber (BDD) | `reports/cucumber/reporte-cucumber.html` / `.json` | `reports/cucumber/reporte-cucumber.html` / `.json` |
| JUnit (Jenkins) | `reports/junit/resultados-playwright.xml` | `reports/junit/resultados-cypress-*.xml` |
| Screenshot en fallo | `reports/test-results/**/test-failed-1.png` (además video, y trace en CI) | `reports/screenshots/**/*(failed).png` |

Los screenshots de fallo también quedan incrustados en los reportes HTML.

## Integración con Jenkins

El [Jenkinsfile](Jenkinsfile) define dos stages obligatorios:

1. **Playwright BDD - Login y Carrito**: `npm ci`, instalación de Chromium y `npm test`. Publica JUnit, artefactos y los reportes HTML.
2. **Cypress BDD - Categorias y Compra**: `npm ci`, `cypress verify` y `npm test`. Publica JUnit, artefactos y el reporte Cucumber.

Cada ejecución de pruebas usa `catchError`. Si una herramienta falla, su stage queda en rojo pero la otra se ejecuta igual. El parámetro `FORZAR_FALLO` permite demostrar las capturas en fallos desde Jenkins.

**Plugins necesarios:** Pipeline, Git, HTML Publisher, JUnit y Timestamper. Para que los reportes HTML con JavaScript se vean dentro de Jenkins, se debe relajar la CSP: `-Dhudson.model.DirectoryBrowserSupport.CSP=`.

### Jenkins local con Docker (opcional)

```bash
cd jenkins
docker compose up -d --build
# http://localhost:8080   usuario: admin   clave: Reto4Admin* (o la variable JENKINS_ADMIN_PASSWORD)
```

La configuración (JCasC) crea el job `reto4-demoblaze`, que lee el `Jenkinsfile` de este repositorio (rama `main`). Para usar un Jenkins propio, crea un job *Pipeline script from SCM* que apunte a tu repositorio Git con *Script Path* = `Jenkinsfile`.

## Decisiones técnicas

- **POM:** cada página o modal es una clase con sus localizadores y acciones. Los steps solo orquestan y validan. En Playwright, los Page Objects se inyectan como *fixtures*.
- **Sincronización:** Demoblaze responde de forma variable. Por eso se espera a las respuestas reales de la API (`/login`, `/addtocart`, `/viewcart`, `/deleteitem`, `/bycat`, `/view`) en lugar de usar esperas fijas.
- **Datos independientes:** el usuario de login se crea en cada ejecución con un nombre único, y cada prueba usa un navegador limpio, sin depender de cookies previas.
