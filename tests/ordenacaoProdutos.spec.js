const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const data = require('../data/userData');

test('Ordenar produtos por preço crescente', async ({ page }) => {
  const login = new LoginPage(page);
  const products = new ProductsPage(page);

  await login.goto();
  await login.login(data.validUser.username, data.validUser.password);

  await products.sortBy('lohi');

  const firstProduct = await products.getFirstProductName();
  expect(firstProduct).toBeTruthy();
});
