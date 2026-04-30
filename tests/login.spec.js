const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const users = require('../data/users.json');

test.describe('Login', () => {
  test('logs in successfully with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.goto();
    await loginPage.login(
      users.validStandardUser.username,
      users.validStandardUser.password
    );

    await productsPage.expectLoaded();
    await expect(productsPage.headerTitle).toHaveText('Products');
  });

  test.describe('Invalid login (data-driven)', () => {
    for (const row of users.invalidLogins) {
      test(`shows error for: ${row.username || '(empty)'} / ${row.password ? '***' : '(empty)'}`, async ({
        page,
      }) => {
        const loginPage = new LoginPage(page);

        await loginPage.goto();
        await loginPage.login(row.username, row.password);

        await expect(loginPage.errorMessage).toContainText(row.expectedErrorSubstring);
      });
    }
  });
});
