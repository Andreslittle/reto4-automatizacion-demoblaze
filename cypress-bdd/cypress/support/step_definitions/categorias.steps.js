import { When, Then } from '@badeball/cypress-cucumber-preprocessor';
import homePage from '../../pages/HomePage';
import { fallar } from '../utils';

When('el usuario selecciona la categoría {string}', (categoria) => {
  homePage.seleccionarCategoria(categoria);
});

Then('el catálogo muestra únicamente los siguientes productos:', (tabla) => {
  const esperados = tabla.hashes().map((fila) => fila.producto);
  if (fallar()) esperados.push('Producto inexistente [FALLO FORZADO]');
  homePage.elementos.titulosProductos().should(($titulos) => {
    const actuales = [...$titulos].map((el) => el.innerText.trim());
    expect(actuales.sort()).to.deep.equal([...esperados].sort());
  });
});

Then('el catálogo no muestra el producto {string}', (producto) => {
  homePage.elementos.titulosProductos().each(($titulo) => {
    expect($titulo.text().trim()).not.to.equal(producto);
  });
});
