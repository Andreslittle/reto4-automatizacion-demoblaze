/**
 * Page Object: página principal (catálogo, categorías y menú).
 */
class HomePage {
  elementos = {
    categoria: (nombre) => cy.contains('a#itemc', nombre),
    titulosProductos: () => cy.get('#tbodyid .card-title a'),
    producto: (nombre) => cy.contains('#tbodyid .card-title a', nombre),
    linkCarrito: () => cy.get('#cartur'),
  };

  visitar() {
    cy.intercept('**/entries').as('catalogo');
    cy.visit('/index.html');
    cy.wait('@catalogo');
    this.elementos.titulosProductos().should('have.length.greaterThan', 0);
  }

  seleccionarCategoria(nombre) {
    cy.intercept('POST', '**/bycat').as('porCategoria');
    this.elementos.categoria(nombre).click();
    cy.wait('@porCategoria');
  }

  abrirProducto(nombre) {
    cy.intercept('POST', '**/view').as('detalleProducto');
    this.elementos.producto(nombre).click();
    cy.wait('@detalleProducto');
  }

  irAlCarrito() {
    cy.intercept('POST', '**/viewcart').as('consultaCarrito');
    this.elementos.linkCarrito().click();
    cy.wait('@consultaCarrito');
  }
}

export default new HomePage();
