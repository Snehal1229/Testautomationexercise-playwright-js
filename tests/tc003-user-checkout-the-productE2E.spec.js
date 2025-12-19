/**
 * User should be able to complete the payment for product added:
 * Verify that a logged-in user can proceed to checkout for the selected product(s) 
 * and successfully complete the payment process
 * -----------
 * 
 */

const { test, expect } = require('@playwright/test');
const { ConsentPage } = require('../pages/ConsentPage');
const { HomePage } = require('../pages/HomePage');
const { LoginPage } = require('../pages/LoginPage');
const { ProductPage } = require('../pages/ProductPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const testData = require('../resources/lowerEnvData.json');
const { userData, paymentData } = testData;
const fs = require('fs');

test('Checkout & Place Order journey', async ({ page }) => {
  const consent = new ConsentPage(page);
  const home = new HomePage(page);
  const login = new LoginPage(page);
  const product = new ProductPage(page);
  const checkout = new CheckoutPage(page);

  const userData = JSON.parse(fs.readFileSync('resources/registeredUser.json'));
  const email = userData.email;
  const password = testData.registrationData.password;
  await page.goto('/');
  await consent.acceptConsentIfVisible();

  await home.goToLogin();
  await login.login(email,password);

  await home.goToProducts();
  await product.addFirstProductToCart();

  await checkout.proceedToCheckout();
  await checkout.placeOrder();
  await checkout.completePayment(paymentData);
  await checkout.verifyOrderPlaced();

  await expect(page.locator('text=Order Placed!')).toBeVisible();
});