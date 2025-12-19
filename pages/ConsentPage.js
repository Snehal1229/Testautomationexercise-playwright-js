/**
 * ConsentPage
 * -----------
 * Here handling of the consent which appears at the start is taken care
 */
 
class ConsentPage {
  constructor(page) {
    this.page = page;
  }

  async acceptConsentIfVisible() {
    const consentButton = this.page.locator('button:has-text("Consent")');
    if (await consentButton.isVisible().catch(() => false)) {
      await consentButton.click();
    }
  }
}

module.exports = { ConsentPage };
