const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const ProductDetailsPage = require('../pages/ProductDetailsPage');
const CartPage = require('../pages/CartPage');
const data = require('../data/userData');

test('Adicionar item ao carrinho', async ({ page }) => {
  const login = new LoginPage(page);
  const products = new ProductsPage(page);
  const details = new ProductDetailsPage(page);
  const cart = new CartPage(page);

  await login.goto();
  await login.login(data.validUser.username, data.validUser.password);

  const productName = 'Sauce Labs Bike Light';
  await products.selectProduct(productName);

  await details.addToCart();
  await cart.goToCart();

  await expect(page.locator('.cart_item')).toHaveCount(1);
});
