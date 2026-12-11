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
