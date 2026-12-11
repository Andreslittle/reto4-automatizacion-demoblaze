/*
 * Reto 4 - Automatización E2E Demoblaze
 * Pipeline CI: cada stage ejecuta los escenarios BDD de una herramienta
 * y publica sus evidencias (reportes HTML, JUnit, screenshots en fallos).
 *
 * Requisitos del agente: Node.js >= 20, dependencias de sistema de
 * Playwright/Cypress (ver jenkins/Dockerfile).
 * Plugins: Pipeline, Git, HTML Publisher, JUnit, Timestamper.
 */
pipeline {
    agent any

    options {
        timestamps()
        timeout(time: 45, unit: 'MINUTES')
        buildDiscarder(logRotator(numToKeepStr: '15'))
        disableConcurrentBuilds()
    }

    parameters {
        booleanParam(name: 'FORZAR_FALLO', defaultValue: false,
            description: 'Altera un valor esperado para demostrar la captura de screenshots en fallos')
    }

    environment {
        CI = 'true'
        FORZAR_FALLO = "${params.FORZAR_FALLO}"
        npm_config_cache = "${WORKSPACE}/.npm-cache"
    }

    stages {
        stage('Playwright BDD - Login y Carrito') {
            steps {
                dir('playwright-bdd') {
                    sh 'node --version && npm --version'
                    sh 'npm ci'
                    sh 'npx playwright install chromium'
                    // catchError: si fallan las pruebas, el stage queda en rojo
                    // pero el pipeline continúa con la otra herramienta.
                    catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
                        sh 'npm test'
                    }
                }
            }
            post {
                always {
                    junit allowEmptyResults: true, testResults: 'playwright-bdd/reports/junit/*.xml'
                    archiveArtifacts allowEmptyArchive: true, artifacts: 'playwright-bdd/reports/**'
                    publishHTML(target: [reportName: 'Playwright - Reporte HTML', reportDir: 'playwright-bdd/reports/playwright-html',
                        reportFiles: 'index.html', keepAll: true, alwaysLinkToLastBuild: true, allowMissing: true])
                    publishHTML(target: [reportName: 'Playwright - Reporte Cucumber', reportDir: 'playwright-bdd/reports/cucumber',
                        reportFiles: 'reporte-cucumber.html', keepAll: true, alwaysLinkToLastBuild: true, allowMissing: true])
                }
            }
        }

        stage('Cypress BDD - Categorias y Compra') {
            steps {
                dir('cypress-bdd') {
                    sh 'npm ci'
                    sh 'npx cypress verify'
                    catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
                        sh 'npm test'
                    }
                }
            }
            post {
                always {
                    junit allowEmptyResults: true, testResults: 'cypress-bdd/reports/junit/*.xml'
                    archiveArtifacts allowEmptyArchive: true, artifacts: 'cypress-bdd/reports/**'
                    publishHTML(target: [reportName: 'Cypress - Reporte Cucumber', reportDir: 'cypress-bdd/reports/cucumber',
                        reportFiles: 'reporte-cucumber.html', keepAll: true, alwaysLinkToLastBuild: true, allowMissing: true])
                }
            }
        }
    }

    post {
        always {
            echo "Ejecución finalizada: ${currentBuild.currentResult}. Evidencias en 'Artifacts' y en los reportes HTML publicados."
        }
    }
}
