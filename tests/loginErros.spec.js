const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const data = require('../data/userData');

test('Usuário inválido deve exibir erro', async ({ page }) => {
  const login = new LoginPage(page);

  await login.goto();
  await login.login(data.invalidUser.username, data.invalidUser.password);

  const error = await login.getErrorMessage();
  expect(error).toContain('Epic sadface');
});
