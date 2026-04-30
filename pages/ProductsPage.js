/**
 * Products (inventory) page — shown after successful login.
 */
class ProductsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.headerTitle = page.locator('.title');
    this.cartLink = page.locator('.shopping_cart_link');
    this.inventoryList = page.locator('.inventory_list');
  }

  async expectLoaded() {
    await this.headerTitle.waitFor({ state: 'visible' });
    await this.inventoryList.waitFor({ state: 'visible' });
  }

  /**
   * Clicks "Add to cart" for a product by its data-test id (e.g. add-to-cart-sauce-labs-backpack).
   * @param {string} addToCartTestId
   */
  async addToCartByTestId(addToCartTestId) {
    await this.page.getByTestId(addToCartTestId).click();
  }

  async openCart() {
    await this.cartLink.click();
  }

  /**
   * @returns {Promise<string>}
   */
  async getCartBadgeCount() {
    const badge = this.page.locator('.shopping_cart_badge');
    if ((await badge.count()) === 0) {
      return '0';
    }
    return (await badge.textContent())?.trim() ?? '0';
  }
}

module.exports = { ProductsPage };
