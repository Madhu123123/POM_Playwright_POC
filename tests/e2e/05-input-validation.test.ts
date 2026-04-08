import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';

test.describe('Input Validation Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
  });

  // Test Case 8: Username Field Accepts Input
  test('TC008: Username field should accept and display typed input @regression @login-feature', async () => {
    const testUsername = 'testuser123';

    await test.step('Enter username', async () => {
      await loginPage.enterUsername(testUsername);
    });

    await test.step('Verify username is entered correctly', async () => {
      const usernameValue = await loginPage.usernameInput.inputValue();
      expect(usernameValue).toBe(testUsername);
    });
  });
});
