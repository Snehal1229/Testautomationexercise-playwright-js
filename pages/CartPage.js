const { expect } = require('@playwright/test');

class CartPage {
  constructor(page) {
    this.page = page;
  }

  /**
   * Verify if a product with the given name is visible in the cart table
   * @param {string} productName - exact name of the product
   */
  async verifyProductInCartTable(productName) {
    // Wait for the cart table to be visible
    await this.page.waitForSelector('table.table-condensed', { timeout: 15000 });

    // Check if the product name exists anywhere inside the table
    const productLocator = this.page.locator(`table.table-condensed >> text="${productName}"`);
    await expect(productLocator).toBeVisible({ timeout: 10000 });
  }
}

module.exports = { CartPage };