/**
 * CheckoutPage
 * -----------
 * In this page the checkout and payment of the product functionality is taken care
 * 
 */

class CheckoutPage {
  constructor(page) {
    this.page = page;
  }

  async proceedToCheckout() {
    await this.page.click('text=Proceed To Checkout');
  }

  async placeOrder() {
   const placeOrderBtn = this.page.locator('text=Place Order');
   await this.page.waitForLoadState('networkidle');
   await placeOrderBtn.scrollIntoViewIfNeeded();
   await placeOrderBtn.waitFor({ state: 'visible', timeout: 15000 });
   await placeOrderBtn.click();
  }

  async completePayment(paymentData) {
    await this.page.waitForURL('**/payment', { timeout: 15000 });
    await this.page.waitForSelector('[data-qa="name-on-card"]', { timeout: 15000 });
    await this.page.fill('[data-qa="name-on-card"]', paymentData.nameOnCard);
    await this.page.fill('[data-qa="card-number"]', paymentData.cardNumber);
    await this.page.fill('[data-qa="cvc"]', paymentData.cvc);
    await this.page.fill('[data-qa="expiry-month"]', paymentData.expiryMonth);
    await this.page.fill('[data-qa="expiry-year"]', paymentData.expiryYear);
    await this.page.click('[data-qa="pay-button"]');
  }

  async verifyOrderPlaced() {
    await this.page.waitForSelector('text=Order Placed!');
  }
}

module.exports = { CheckoutPage };