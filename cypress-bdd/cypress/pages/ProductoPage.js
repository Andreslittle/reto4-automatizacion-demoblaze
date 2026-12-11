/**
 * Page Object: detalle de producto.
 */
class ProductoPage {
  elementos = {
    nombre: () => cy.get('#tbodyid .name'),
    btnAgregar: () => cy.contains('a', 'Add to cart'),
  };

  validarProducto(nombre) {
    this.elementos.nombre().should('have.text', nombre);
  }

  /** Agrega al carrito y valida la alerta nativa "Product added". */
  agregarAlCarrito() {
    const alertas = [];
    cy.on('window:alert', (texto) => alertas.push(texto));
    cy.intercept('POST', '**/addtocart').as('agregarCarrito');
    this.elementos.btnAgregar().click();
    cy.wait('@agregarCarrito');
    cy.wrap(alertas).should((lista) => expect(lista.join(' ')).to.contain('Product added'));
  }
}

export default new ProductoPage();
