import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';

test.describe('UI Element Validation Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
  });

  // Test Case 10: Verify Submit Button Is Enabled
  test('TC010: Submit button should be clickable and functional @regression @smoke @login-feature', async () => {
    await test.step('Verify submit button is visible', async () => {
      const isVisible = await loginPage.submitButton.isVisible();
      expect(isVisible).toBeTruthy();
    });

    await test.step('Verify submit button is enabled', async () => {
      const isEnabled = await loginPage.submitButton.isEnabled();
      expect(isEnabled).toBeTruthy();
    });

    await test.step('Verify submit button text', async () => {
      const buttonText = await loginPage.submitButton.textContent();
      expect(buttonText?.trim().toLowerCase()).toContain('submit');
    });
  });
});
