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
