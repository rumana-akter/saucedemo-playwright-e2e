const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');
const users = require('../data/users.json');

test.describe('Cart', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    await loginPage.goto();
    await loginPage.login(
      users.validStandardUser.username,
      users.validStandardUser.password
    );
    await productsPage.expectLoaded();
  });

  test('adds a product to the cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const backpack = users.products.backpack;

    await productsPage.addToCartByTestId(backpack.addToCartTestId);
    await expect.poll(async () => productsPage.getCartBadgeCount()).toBe('1');

    await productsPage.openCart();
    await cartPage.expectLoaded();
    await expect(cartPage.cartItems).toHaveCount(1);
  });

  test('removes a product from the cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const backpack = users.products.backpack;

    await productsPage.addToCartByTestId(backpack.addToCartTestId);
    await productsPage.openCart();
    await cartPage.expectLoaded();

    await cartPage.removeByTestId(backpack.removeTestId);

    await expect(cartPage.cartItems).toHaveCount(0);
  });
});
