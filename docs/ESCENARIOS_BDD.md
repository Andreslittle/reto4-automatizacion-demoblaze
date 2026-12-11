# Escenarios BDD (Gherkin) – Reto 4 Demoblaze

Sitio bajo prueba: https://www.demoblaze.com/index.html

| # | Funcionalidad | Escenario | Herramienta | Archivo `.feature` |
|---|---------------|-----------|-------------|--------------------|
| 1 | Registro de usuario + login | Inicio de sesión exitoso con un usuario recién registrado | Playwright | `playwright-bdd/features/login.feature` |
| 2 | Agregar y eliminar del carrito | Agregar un producto al carrito y luego eliminarlo | Playwright | `playwright-bdd/features/carrito.feature` |
| 3 | Navegación por categorías | Filtrar el catálogo por la categoría Laptops | Cypress | `cypress-bdd/cypress/e2e/features/categorias.feature` |
| 4 | Proceso de compra (modales) | Compra exitosa de un producto desde el carrito | Cypress | `cypress-bdd/cypress/e2e/features/compra.feature` |

- **Herramienta 1, Playwright:** funcionalidades críticas (autenticación y carrito).
- **Herramienta 2, Cypress:** flujos principales del cliente (buscar en el catálogo y comprar).

Los 4 escenarios están automatizados, 2 por herramienta.

---

## Escenario 1: Inicio de sesión (Playwright)

```gherkin
@playwright @login @critico
Feature: Inicio de sesión en Demoblaze
  Como cliente de la tienda Demoblaze
  Quiero iniciar sesión con mi cuenta
  Para realizar mis compras de forma identificada

  Scenario: Inicio de sesión exitoso con un usuario recién registrado
    Given que el usuario se encuentra en la página principal de Demoblaze
    And existe un usuario registrado con la contraseña "Reto4*Demo"
    When el usuario inicia sesión con sus credenciales
    Then la barra de navegación muestra el mensaje de bienvenida con su nombre de usuario
    And la opción "Log out" está disponible
```
La precondición registra un usuario único (`reto4_<timestamp>`) desde el modal *Sign up* y valida la alerta `Sign up successful.`. Así la prueba no depende de datos previos.

## Escenario 2: Agregar y eliminar del carrito (Playwright)

```gherkin
@playwright @carrito @critico
Feature: Gestión del carrito de compras
  Como cliente de la tienda Demoblaze
  Quiero agregar y eliminar productos del carrito
  Para controlar los artículos que voy a comprar

  Scenario: Agregar un producto al carrito y luego eliminarlo
    Given que el usuario se encuentra en la página principal de Demoblaze
    When el usuario agrega el producto "Samsung galaxy s6" al carrito
    Then el sistema confirma la acción con la alerta "Product added"
    And el carrito contiene el producto "Samsung galaxy s6" con precio "360"
    When el usuario elimina el producto "Samsung galaxy s6" del carrito
    Then el carrito queda vacío
```

## Escenario 3: Navegación por categorías (Cypress)

```gherkin
@cypress @categorias @flujo-principal
Feature: Navegación por categorías de productos
  Como cliente de la tienda Demoblaze
  Quiero filtrar el catálogo por categoría
  Para encontrar rápidamente el tipo de producto que necesito

  Scenario: Filtrar el catálogo por la categoría Laptops
    Given que el usuario se encuentra en la página principal de Demoblaze
    When el usuario selecciona la categoría "Laptops"
    Then el catálogo muestra únicamente los siguientes productos:
      | producto            |
      | Sony vaio i5        |
      | Sony vaio i7        |
      | MacBook air         |
      | Dell i7 8gb         |
      | 2017 Dell 15.6 Inch |
      | MacBook Pro         |
    And el catálogo no muestra el producto "Samsung galaxy s6"
```

## Escenario 4: Proceso de compra (Cypress)

```gherkin
@cypress @compra @flujo-principal
Feature: Proceso de compra
  Como cliente de la tienda Demoblaze
  Quiero completar la compra de los productos de mi carrito
  Para recibir la confirmación de mi pedido

  Scenario: Compra exitosa de un producto desde el carrito
    Given que el usuario se encuentra en la página principal de Demoblaze
    And el usuario agrega el producto "Nokia lumia 1520" al carrito
    When el usuario realiza el pedido con los siguientes datos:
      | nombre  | Cliente Reto 4   |
      | pais    | Colombia         |
      | ciudad  | Medellin         |
      | tarjeta | 4111111111111111 |
      | mes     | 12               |
      | anio    | 2027             |
    Then el sistema muestra el mensaje "Thank you for your purchase!"
    And el comprobante muestra el monto "820 USD" y el nombre "Cliente Reto 4"
```
La tarjeta `4111111111111111` es un número de prueba estándar, no un dato real.
