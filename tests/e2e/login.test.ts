import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';
import { testData, expectedMessages, urls } from '../../src/utils/testData';

test.describe('Login Feature Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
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
