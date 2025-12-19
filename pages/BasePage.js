/**
 * BasePage
 * -----------
 * The basic navigation of url is done here
 */

class BasePage {
  constructor(page) {
    this.page = page;
  }

  async navigate(path) {
    await this.page.goto(path);
  }
}

module.exports = { BasePage };
