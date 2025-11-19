const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const ProductDetailsPage = require('../pages/ProductDetailsPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');
const data = require('../data/userData');

test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(data.validUser.username, data.validUser.password);
});

test('Fluxo completo de compra', async ({ page }) => {
  const products = new ProductsPage(page);
  const details = new ProductDetailsPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  const productName = 'Sauce Labs Backpack';
  await products.selectProduct(productName);

  const info = await details.getProductInfo();
  expect(info.title).toBe(productName);

  await details.addToCart();
  await cart.goToCart();
  await cart.checkout();

  await checkout.fillData(
    data.checkout.firstName,
    data.checkout.lastName,
    data.checkout.postalCode
  );

  await checkout.finishOrder();

  const msg = await checkout.getSuccessMessage();
  expect(msg).toContain('Thank you for your order!');
});
