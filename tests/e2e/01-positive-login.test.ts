import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';
import { testData, expectedMessages } from '../../src/utils/testData';

test.describe('Positive Login Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    // Maximize the browser window before navigation
    await page.setViewportSize({ width: 1920, height: 1080 });
    await loginPage.navigateToLoginPage();
  });

  // Test Case 1: Positive Login with Valid Credentials
  test('TC001: User should be able to login with valid credentials @regression @smoke @login-feature', async () => {
    await test.step('Enter valid username', async () => {
      await loginPage.enterUsername(testData.validCredentials.username);
    });

    await test.step('Enter valid password', async () => {
      await loginPage.enterPassword(testData.validCredentials.password);
    });

    await test.step('Click submit button', async () => {
      await loginPage.clickSubmitButton();
    });

    await test.step('Verify success page URL', async () => {
      const currentUrl = await loginPage.getPageUrl();
      expect(currentUrl).toContain(expectedMessages.successUrl);
    });

    await test.step('Verify success message is displayed', async () => {
      const isSuccessDisplayed = await loginPage.isSuccessMessageDisplayed();
      expect(isSuccessDisplayed).toBeTruthy();
    });

    await test.step('Verify logout button is displayed', async () => {
      const isLogoutDisplayed = await loginPage.isLogoutButtonDisplayed();
      expect(isLogoutDisplayed).toBeTruthy();
    });
  });
});
