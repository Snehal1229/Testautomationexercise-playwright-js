/**
 * NewRegistrationPAge
 * -----------
 * Handles all interactions related to
 * the user registration.
 */


class SignupPage {
  constructor(page) {
    this.page = page;
  }

  async startSignup(name, email) {
    await this.page.fill('[data-qa="signup-name"]', name);
    await this.page.fill('[data-qa="signup-email"]', email);
    await this.page.click('[data-qa="signup-button"]');
  }

  async fillAccountDetails(data) {
    await this.page.check('#id_gender1');
    await this.page.fill('[data-qa="password"]', data.password);

    await this.page.selectOption('[data-qa="days"]', data.dob.day);
    await this.page.selectOption('[data-qa="months"]', data.dob.month);
    await this.page.selectOption('[data-qa="years"]', data.dob.year);

    await this.page.locator('[data-qa="first_name"]').scrollIntoViewIfNeeded();

    await this.page.fill('[data-qa="first_name"]', data.address.firstName);
    await this.page.fill('[data-qa="last_name"]', data.address.lastName);
    await this.page.fill('[data-qa="company"]', data.address.company);
    await this.page.fill('[data-qa="address"]', data.address.address1);

    await this.page.selectOption('[data-qa="country"]', data.address.country);
    await this.page.fill('[data-qa="state"]', data.address.state);
    await this.page.fill('[data-qa="city"]', data.address.city);
    await this.page.fill('[data-qa="zipcode"]', data.address.zipcode);
    await this.page.fill('[data-qa="mobile_number"]', data.address.mobile);

    await this.page.click('[data-qa="create-account"]');
  }
}

module.exports = { SignupPage };