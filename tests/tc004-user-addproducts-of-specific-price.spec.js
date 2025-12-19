/**
 * Add All Products Priced Below 1000 Rupees to Cart
 * Verify that a user can identify and add all products priced below 1000 Rupees 
 * to the shopping cart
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

test('Add all products priced under configured value @priceFilter', async ({ page }) => {
  const consent = new ConsentPage(page);
  const home = new HomePage(page);
  const login = new LoginPage(page);
  const product = new ProductPage(page);
  const checkout = new CheckoutPage(page);
  const priceLimit = testData.priceFilter.maxPrice;
  const userData = JSON.parse(fs.readFileSync('resources/registeredUser.json'));
  const email = userData.email;
  const password = testData.registrationData.password;
  await page.goto('/');
  await consent.acceptConsentIfVisible();

  await home.goToLogin();
  await login.login(email,password);
  await home.goToProducts();

  await page.waitForSelector('.features_items');

  const products = page.locator('.product-image-wrapper');
  const count = await products.count();

  let addedCount = 0;

  for (let i = 0; i < count; i++) {
    const product = products.nth(i);
    const priceText = await product.locator('.productinfo h2').innerText();
    const price = parseInt(priceText.replace(/\D/g, ''), 10);

    if (price < priceLimit) {
      await product.hover();
      await product.locator('text=Add to cart').first().click();
      await page.locator('text=Continue Shopping').click();
      addedCount++;
    }
  }

  await page.click('a[href="/view_cart"]');
  const cartItems = await page.locator('.cart_info tbody tr').count();
  expect(cartItems).toBe(addedCount);
});
