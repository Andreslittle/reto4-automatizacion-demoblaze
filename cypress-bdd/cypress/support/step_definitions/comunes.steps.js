import { Given } from '@badeball/cypress-cucumber-preprocessor';
import homePage from '../../pages/HomePage';

Given('que el usuario se encuentra en la página principal de Demoblaze', () => {
  homePage.visitar();
});
