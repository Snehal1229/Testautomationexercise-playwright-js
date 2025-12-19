/**
 * ProductPage
 * -----------
 * Here adding the product to the cart functionality is taken care
 */

class ProductPage {
  constructor(page) {
    this.page = page;
  }

  async addFirstProductToCart() {
    await this.page.hover('.product-image-wrapper');
    await this.page.click('text=Add to cart');
    await this.page.click('text=View Cart');
  }
  
  // Select product dynamically by name
async addProductToCartByName(productName) {
    // Wait for products to load
    await this.page.waitForSelector('.productinfo', { timeout: 10000 });

    const productLocator = this.page.locator('.productinfo:has-text("' + productName + '")');

    if ((await productLocator.count()) === 0) {
      throw new Error(`Product "${productName}" not found on the page`);
    }

    await productLocator.scrollIntoViewIfNeeded();
    await productLocator.locator('text=Add to cart').click();

    return productName;
  }
  
}

module.exports = { ProductPage };