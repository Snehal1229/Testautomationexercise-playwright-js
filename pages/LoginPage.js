/**
 * LoginPage
 * -----------
 * This page contains all locators and methods related to user login
 */

class LoginPage {
  constructor(page) {
    this.page = page;
  }

  async login(email, password) {
    await this.page.fill('[data-qa="login-email"]', email);
    await this.page.fill('[data-qa="login-password"]', password);
    await this.page.click('[data-qa="login-button"]');
  }
}

module.exports = { LoginPage };
