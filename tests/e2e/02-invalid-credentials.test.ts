import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';
import { testData, expectedMessages } from '../../src/utils/testData';

test.describe('Invalid Credentials Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
  });

  // Test Case 2: Negative Test - Invalid Username
  test('TC002: Login should fail with invalid username @regression @smoke @login-feature', async () => {
    await test.step('Enter invalid username', async () => {
      await loginPage.enterUsername(testData.invalidUsername.username);
    });

    await test.step('Enter valid password', async () => {
      await loginPage.enterPassword(testData.invalidUsername.password);
    });

    await test.step('Click submit button', async () => {
      await loginPage.clickSubmitButton();
    });

    await test.step('Verify error message is displayed', async () => {
      const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
      expect(isErrorDisplayed).toBeTruthy();
    });

    await test.step('Verify error message text', async () => {
      const errorText = await loginPage.getErrorMessage();
      expect(errorText.trim()).toBe(expectedMessages.invalidUsername);
    });
  });

  // Test Case 3: Negative Test - Invalid Password
  test('TC003: Login should fail with invalid password @regression @smoke @login-feature', async () => {
    await test.step('Enter valid username', async () => {
      await loginPage.enterUsername(testData.invalidPassword.username);
    });

    await test.step('Enter invalid password', async () => {
      await loginPage.enterPassword(testData.invalidPassword.password);
    });

    await test.step('Click submit button', async () => {
      await loginPage.clickSubmitButton();
    });

    await test.step('Verify error message is displayed', async () => {
      const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
      expect(isErrorDisplayed).toBeTruthy();
    });

    await test.step('Verify error message text', async () => {
      const errorText = await loginPage.getErrorMessage();
      expect(errorText.trim()).toBe(expectedMessages.invalidPassword);
    });
  });
});
