import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly usernameInput = this.page.getByRole('textbox', { name: /username/i });
  readonly passwordInput = this.page.getByRole('textbox', { name: /password/i });
  readonly submitButton = this.page.getByRole('button', { name: /submit/i });
  readonly logoutButton = this.page.getByRole('button', { name: /log out/i });
  readonly errorMessage = this.page.locator('#error');
  readonly successMessage = this.page.locator('.post-title');

  constructor(page: Page) {
    super(page);
  }

  async navigateToLoginPage() {
    await this.navigateTo('/practice-test-login/');
    await this.page.waitForLoadState('networkidle');
  }

  async enterUsername(username: string) {
    await this.usernameInput.fill(username);
  }

  async enterPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  async clickSubmitButton() {
    await this.submitButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async clickLogoutButton() {
    await this.logoutButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async login(username: string, password: string) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickSubmitButton();
  }

  async getErrorMessage(): Promise<string> {
    return await this.errorMessage.textContent() || '';
  }

  async isErrorMessageDisplayed(): Promise<boolean> {
    return await this.errorMessage.isVisible();
  }

  async isSuccessMessageDisplayed(): Promise<boolean> {
    return await this.successMessage.isVisible();
  }

  async getSuccessMessage(): Promise<string> {
    return await this.successMessage.textContent() || '';
  }

  async isLogoutButtonDisplayed(): Promise<boolean> {
    return await this.logoutButton.isVisible();
  }

  async clearUsername() {
    await this.usernameInput.clear();
  }

  async clearPassword() {
    await this.passwordInput.clear();
  }

  async isUsernameInputEmpty(): Promise<boolean> {
    return (await this.usernameInput.inputValue()).length === 0;
  }

  async isPasswordInputEmpty(): Promise<boolean> {
    return (await this.passwordInput.inputValue()).length === 0;
  }

  async getPageUrl(): Promise<string> {
    return await this.getCurrentUrl();
  }
}
