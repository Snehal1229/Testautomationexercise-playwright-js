/**
 * Validate if user is able to add product to the cart
 * -----------
 * 
 */

const { test, expect } = require('@playwright/test');
const { ConsentPage } = require('../pages/ConsentPage');
const { HomePage } = require('../pages/HomePage');
const { LoginPage } = require('../pages/LoginPage');
const { ProductPage } = require('../pages/ProductPage');

// Load environment-specific JSON test data
const testData = require('../resources/lowerEnvData.json');
const { userData, productData } = testData;
const fs = require('fs');

test('Major flow: Login → Add product to cart', async ({ page }) => {
  const consent = new ConsentPage(page);
  const home = new HomePage(page);
  const login = new LoginPage(page);
  const product = new ProductPage(page);
  const userData = JSON.parse(fs.readFileSync('resources/registeredUser.json'));
  const email = userData.email;
  const password = testData.registrationData.password;
  await page.goto('/');
  await consent.acceptConsentIfVisible();

  await home.goToLogin();
  await login.login(email,password);

  await home.goToProducts();
  await product.addFirstProductToCart(productData.firstProduct.name);

  await expect(page).toHaveURL(/view_cart/);
});
