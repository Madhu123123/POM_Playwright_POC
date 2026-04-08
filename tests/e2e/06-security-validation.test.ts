import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';

test.describe('Security Validation Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
  });

  // Test Case 9: Password Field Is Secure
  test('TC009: Password field should be of type password for security @regression', async () => {
    const testPassword = 'Password123';

    await test.step('Enter password in password field', async () => {
      await loginPage.enterPassword(testPassword);
    });

    await test.step('Verify password field type is password', async () => {
      const fieldType = await loginPage.passwordInput.getAttribute('type');
      expect(fieldType).toBe('password');
    });
  });
});
