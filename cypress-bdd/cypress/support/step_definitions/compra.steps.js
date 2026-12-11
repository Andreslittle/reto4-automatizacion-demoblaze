import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import homePage from '../../pages/HomePage';
import productoPage from '../../pages/ProductoPage';
import carritoPage from '../../pages/CarritoPage';
import { esperado } from '../utils';

Given('el usuario agrega el producto {string} al carrito', (producto) => {
  homePage.abrirProducto(producto);
  productoPage.validarProducto(producto);
  productoPage.agregarAlCarrito();
});

When('el usuario realiza el pedido con los siguientes datos:', (tabla) => {
  homePage.irAlCarrito();
  carritoPage.validarCarritoConProductos();
  carritoPage.realizarPedido(tabla.rowsHash());
});

Then('el sistema muestra el mensaje {string}', (mensaje) => {
  carritoPage.elementos.comprobante().should('be.visible').find('h2').should('have.text', esperado(mensaje));
});

Then('el comprobante muestra el monto {string} y el nombre {string}', (monto, nombre) => {
  carritoPage.elementos
    .comprobante()
    .find('p.lead')
    .should('contain', `Amount: ${monto}`)
    .and('contain', `Name: ${nombre}`);
});
