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
