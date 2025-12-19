/**
 * AccountPage
 * -----------
 * makes sure successfull user account is created
 * the user registration (signup) page.
 */

class AccountPage {
  constructor(page) {
    this.page = page;
  }

  async verifyAccountCreated() {
    await this.page.waitForSelector('text=Account Created!');
  }
}

module.exports = { AccountPage };