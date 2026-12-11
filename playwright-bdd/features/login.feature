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
