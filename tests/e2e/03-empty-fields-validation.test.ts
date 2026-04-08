import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';
import { testData } from '../../src/utils/testData';

test.describe('Empty Fields Validation Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
  });

  // Test Case 4: Empty Username Field
  test('TC004: Login should fail when username field is empty @regression @login-feature', async () => {
    await test.step('Leave username field empty', async () => {
      await loginPage.clearUsername();
    });

    await test.step('Enter valid password', async () => {
      await loginPage.enterPassword(testData.emptyPassword.password);
    });

    await test.step('Click submit button', async () => {
      await loginPage.clickSubmitButton();
    });

    await test.step('Verify username input is empty', async () => {
      const isEmpty = await loginPage.isUsernameInputEmpty();
      expect(isEmpty).toBeTruthy();
    });

    await test.step('Verify page remains on login page', async () => {
      const currentUrl = await loginPage.getPageUrl();
      expect(currentUrl).toContain('/practice-test-login/');
    });
  });

  // Test Case 5: Empty Password Field
  test('TC005: Login should fail when password field is empty @regression @login-feature', async () => {
    await test.step('Enter valid username', async () => {
      await loginPage.enterUsername(testData.emptyPassword.username);
    });

    await test.step('Leave password field empty', async () => {
      await loginPage.clearPassword();
    });

    await test.step('Click submit button', async () => {
      await loginPage.clickSubmitButton();
    });

    await test.step('Verify password input is empty', async () => {
      const isEmpty = await loginPage.isPasswordInputEmpty();
      expect(isEmpty).toBeTruthy();
    });

    await test.step('Verify page remains on login page', async () => {
      const currentUrl = await loginPage.getPageUrl();
      expect(currentUrl).toContain('/practice-test-login/');
    });
  });

  // Test Case 6: Both Username and Password Empty
  test('TC006: Login should fail when both fields are empty @regression @login-feature', async () => {
    await test.step('Leave both username and password fields empty', async () => {
      await loginPage.clearUsername();
      await loginPage.clearPassword();
    });

    await test.step('Click submit button', async () => {
      await loginPage.clickSubmitButton();
    });

    await test.step('Verify both inputs are empty', async () => {
      const usernameEmpty = await loginPage.isUsernameInputEmpty();
      const passwordEmpty = await loginPage.isPasswordInputEmpty();
      expect(usernameEmpty).toBeTruthy();
      expect(passwordEmpty).toBeTruthy();
    });

    await test.step('Verify page remains on login page', async () => {
      const currentUrl = await loginPage.getPageUrl();
      expect(currentUrl).toContain('/practice-test-login/');
    });
  });
});
