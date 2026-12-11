# Evidencias – Reto 4 Demoblaze

Todas las evidencias se generaron automáticamente al ejecutar las pruebas.

## 01-ejecucion-exitosa: 4 de 4 escenarios aprobados
| Herramienta | Reporte principal | Otros |
|-------------|-------------------|-------|
| Playwright | `playwright/playwright-html/index.html` | `playwright/cucumber/reporte-cucumber.html`, `playwright/junit/*.xml` |
| Cypress | `cypress/cucumber/reporte-cucumber.html` | `cypress/cucumber/reporte-cucumber.json`, `cypress/junit/*.xml` |

## 02-fallo-forzado: screenshots en fallos (`FORZAR_FALLO=true`)
| Herramienta | Screenshots del fallo |
|-------------|-----------------------|
| Playwright | `playwright/test-results/*/test-failed-1.png` (+ `video.webm`). También aparecen en los reportes HTML. |
| Cypress | `cypress/screenshots/*/* (failed).png`. También aparecen en el reporte Cucumber. |

## 03-jenkins: pipeline `reto4-demoblaze`
- `build1-exitoso-*`: build #1, los dos stages en verde (2/2 Playwright y 2/2 Cypress).
- `build2-fallo-forzado-*`: build #2 con el parámetro `FORZAR_FALLO=true`. Los dos stages quedan en rojo y publican sus reportes y screenshots.

| Archivo | Contenido |
|---------|-----------|
| `*-01-job-stage-view.png` | Stage View con los 2 stages obligatorios |
| `*-02-detalle-build.png` | Detalle del build (revisión Git del Jenkinsfile y pruebas) |
| `*-03-resultados-junit.png` | Resultados JUnit publicados |
| `*-04-artefactos.png` | Artefactos archivados (reportes y screenshots) |
| `*-05-consola.png` | Salida de consola |
| `*-06/07/08-reporte-*.png` | Reportes HTML publicados con HTML Publisher |
