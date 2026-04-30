const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const users = require('../data/users.json');

test.describe('Checkout', () => {
  test('completes full checkout flow', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);
    const backpack = users.products.backpack;
    const buyer = users.checkoutUser;

    await loginPage.goto();
    await loginPage.login(
      users.validStandardUser.username,
      users.validStandardUser.password
    );
    await productsPage.expectLoaded();

    await productsPage.addToCartByTestId(backpack.addToCartTestId);
    await productsPage.openCart();
    await cartPage.expectLoaded();
    await cartPage.proceedToCheckout();

    await checkoutPage.expectStepOneLoaded();
    await checkoutPage.fillYourInformation({
      firstName: buyer.firstName,
      lastName: buyer.lastName,
      postalCode: buyer.postalCode,
    });
    await checkoutPage.continueToOverview();

    await checkoutPage.finishOrder();

    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });
});
