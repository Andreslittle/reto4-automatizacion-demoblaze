/**
 * Page Object: carrito, formulario de pedido y comprobante de compra.
 */
class CarritoPage {
  elementos = {
    filas: () => cy.get('#tbodyid tr'),
    total: () => cy.get('#totalp'),
    btnRealizarPedido: () => cy.contains('button', 'Place Order'),
    modalPedido: () => cy.get('#orderModal'),
    inputNombre: () => cy.get('#name'),
    inputPais: () => cy.get('#country'),
    inputCiudad: () => cy.get('#city'),
    inputTarjeta: () => cy.get('#card'),
    inputMes: () => cy.get('#month'),
    inputAnio: () => cy.get('#year'),
    btnComprar: () => cy.contains('#orderModal button', 'Purchase'),
    comprobante: () => cy.get('.sweet-alert'),
  };

  validarCarritoConProductos() {
    this.elementos.filas().should('have.length.greaterThan', 0);
    this.elementos.total().invoke('text').should('not.be.empty');
  }

  realizarPedido(datos) {
    this.elementos.btnRealizarPedido().click();
    this.elementos.modalPedido().should('be.visible');
    this.elementos.inputNombre().type(datos.nombre);
    this.elementos.inputPais().type(datos.pais);
    this.elementos.inputCiudad().type(datos.ciudad);
    this.elementos.inputTarjeta().type(datos.tarjeta);
    this.elementos.inputMes().type(datos.mes);
    this.elementos.inputAnio().type(datos.anio);
    this.elementos.btnComprar().click();
  }
}

export default new CarritoPage();
