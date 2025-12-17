import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * LoginPage functionality
 * 
 * Handles:
 * - User authentication
 * - Login validation
 * - Error message handling
 */
export class LoginPage extends BasePage {
  // Locators
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessage: Locator;
  private readonly loginTitle: Locator;
  private readonly forgotPasswordLink: Locator;
  private readonly brandingLogo: Locator;

  constructor(page: Page) {
    super(page);
    
    // Initialize locators
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('button[type="submit"]');
    this.errorMessage = page.locator('.oxd-alert-content-text');
    this.loginTitle = page.locator('.orangehrm-login-title');
    this.forgotPasswordLink = page.locator('.orangehrm-login-forgot-header');
    this.brandingLogo = page.locator('.orangehrm-login-branding img');
  }

  /**
   * Navigate to login page
   */
  async goto(): Promise<void> {
    await this.navigateTo('/web/index.php/auth/login');
    await this.waitForPageLoad();
  }

  /**
   * Verify login page is displayed
   */
  async verifyLoginPageDisplayed(): Promise<void> {
    await expect(this.usernameInput, 'Username field should be visible').toBeVisible();
    await expect(this.passwordInput, 'Password field should be visible').toBeVisible();
    await expect(this.loginButton, 'Login button should be visible').toBeVisible();
  }

  /**
   * Enter username
   * @param username - Username to enter
   */
  async enterUsername(username: string): Promise<void> {
    await this.fillInput(this.usernameInput, username);
  }

  /**
   * Enter password
   * @param password - Password to enter
   */
  async enterPassword(password: string): Promise<void> {
    await this.fillInput(this.passwordInput, password);
  }

  /**
   * Click login button
   */
  async clickLogin(): Promise<void> {
    await this.loginButton.click();
  }

  /**
   * Perform complete login action
   * @param username - Username
   * @param password - Password
   */
  async login(username: string, password: string): Promise<void> {
    console.log(`Logging in with username: ${username}`);
    
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
    
    // Wait for navigation or error
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Verify successful login by checking URL change
   */
  async verifySuccessfulLogin(): Promise<void> {
    await expect(this.page, 'Should navigate to dashboard after login')
      .toHaveURL(/.*dashboard.*/i, { timeout: 15000 });
  }

  /**
   * Verify login error message
   * @param expectedMessage - Expected error message
   */
  async verifyErrorMessage(expectedMessage: string): Promise<void> {
    await expect(this.errorMessage, `Error message should contain: ${expectedMessage}`)
      .toContainText(expectedMessage);
  }

  /**
   * Check if login page is displayed
   */
  async isLoginPageDisplayed(): Promise<boolean> {
    return await this.isVisible(this.usernameInput);
  }

  /**
   * Get login title text
   */
  async getLoginTitleText(): Promise<string> {
    return await this.getTextContent(this.loginTitle);
  }
}

