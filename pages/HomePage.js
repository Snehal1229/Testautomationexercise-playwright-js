/**
 * HomePage
 * -----------
 * Here the basic login is taken care.
 */

class HomePage {
  constructor(page) {
    this.page = page;
  }

  async goToLogin() {
    await this.page.click('text=Signup / Login');
  }

  async goToProducts() {
    await this.page.click('text=Products');
  }

  async goToCart() {
    await this.page.click('a[href="/view_cart"]');
  }

  async logout() {
    await this.page.click('a[href="/logout"]');
    await this.page.waitForSelector('a[href="/login"]', { timeout: 10000 });
  }
}

module.exports = { HomePage };
