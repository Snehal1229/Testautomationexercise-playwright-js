const { test } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { LoginPage } = require('../pages/LoginPage');
const { ProductPage } = require('../pages/ProductPage');
const { CartPage } = require('../pages/CartPage');
const { ConsentPage } = require('../pages/ConsentPage');
const testData = require('../resources/lowerEnvData.json');
const { userData } = testData;
const fs = require('fs');
const USER_SELECTED_PRODUCT = 'Blue Top'; // User input

test('Cart retention - product present in cart table after relogin', async ({ page }) => {
  const consent = new ConsentPage(page);
  const home = new HomePage(page);
  const login = new LoginPage(page);
  const product = new ProductPage(page);
  const cart = new CartPage(page);
  const userData = JSON.parse(fs.readFileSync('resources/registeredUser.json'));
  const email = userData.email;
  const password = testData.registrationData.password;
  await page.goto('/');
  await consent.acceptConsentIfVisible();

  // Login and add the user-provided product
  await home.goToLogin();
  await login.login(email, password);
  await home.goToProducts();
  await product.addProductToCartByName(USER_SELECTED_PRODUCT);

  // Log out
  await home.logout();

  // Log back in
  await home.goToLogin();
  await login.login(email, password);

  // Navigate to cart and verify the product exists in the cart table
  await home.goToCart();
  await cart.verifyProductInCartTable(USER_SELECTED_PRODUCT);
});