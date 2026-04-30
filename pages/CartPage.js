/**
 * Shopping cart page.
 */
class CartPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.headerTitle = page.locator('.title');
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.getByTestId('checkout');
  }

  async goto() {
    await this.page.goto('/cart.html');
  }

  async expectLoaded() {
    await this.headerTitle.waitFor({ state: 'visible' });
  }

  /**
   * @returns {Promise<number>}
   */
  async getItemCount() {
    return this.cartItems.count();
  }

  /**
   * Removes a line item using its remove button data-test id.
   * @param {string} removeTestId e.g. remove-sauce-labs-backpack
   */
  async removeByTestId(removeTestId) {
    await this.page.getByTestId(removeTestId).click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}

module.exports = { CartPage };
