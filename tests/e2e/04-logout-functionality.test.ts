import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';
import { testData } from '../../src/utils/testData';

test.describe('Logout Functionality Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
  });

  // Test Case 7: Logout Functionality
  test('TC007: User should be able to logout after successful login @regression @smoke @login-feature', async () => {
    await test.step('Login with valid credentials', async () => {
      await loginPage.login(testData.validCredentials.username, testData.validCredentials.password);
    });

    await test.step('Verify logout button is present', async () => {
      const isLogoutDisplayed = await loginPage.isLogoutButtonDisplayed();
      expect(isLogoutDisplayed).toBeTruthy();
    });

    await test.step('Click logout button', async () => {
      await loginPage.clickLogoutButton();
    });

    await test.step('Verify page returns to login page', async () => {
      const currentUrl = await loginPage.getPageUrl();
      expect(currentUrl).toContain('/practice-test-login/');
    });
  });
});
