/**
 * Validation of user registration and if user is able to sign up
 * -----------
 * 
 */

const { test, expect } = require('@playwright/test');
const { ConsentPage } = require('../pages/ConsentPage');
const { HomePage } = require('../pages/HomePage');
const { SignupPage } = require('../pages/NewRegistrationPage');
const { AccountPage } = require('../pages/AccountPage');
const { handleQueueIfPresent } = require('../utils/siteAvailability');
const fs = require('fs');
const testData = require('../resources/lowerEnvData.json');

test('User Registration flow', async ({ page }) => {
  const consent = new ConsentPage(page);
  const home = new HomePage(page);
  const signup = new SignupPage(page);
  const account = new AccountPage(page);

  // Generate unique email
  const uniqueEmail = `testuser_${Date.now()}@example.com`;
  console.log(`Generated test email: ${uniqueEmail}`);
  fs.writeFileSync('resources/registeredUser.json', JSON.stringify({ email: uniqueEmail }));
  await page.goto('/');
  await handleQueueIfPresent(page);
  await consent.acceptConsentIfVisible();
  await home.goToLogin();
  await signup.startSignup(
    testData.registrationData.name,
    uniqueEmail
  );

  await signup.fillAccountDetails(testData.registrationData);
  await account.verifyAccountCreated();
  await expect(page.locator('text=Account Created!')).toBeVisible();
});