import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * DashboardPage class
 * 
 * Handles:
 * - Dashboard verification
 * - Navigation to other modules
 * - User menu actions (logout)
 */
export class DashboardPage extends BasePage {
  // Locators
  private readonly dashboardHeader: Locator;
  private readonly userDropdown: Locator;
  private readonly logoutLink: Locator;
  private readonly pimMenuItem: Locator;

  constructor(page: Page) {
    super(page);
    
    // Initialize locators
    this.dashboardHeader = page.locator('h6:has-text("Dashboard")');
    this.userDropdown = page.locator('.oxd-userdropdown-tab');
    this.logoutLink = page.locator('a:has-text("Logout")');
    this.pimMenuItem = page.locator('.oxd-main-menu-item:has-text("PIM")');
  }

  /**
   * Navigate to dashboard
   */
  async goto(): Promise<void> {
    await this.navigateTo('/web/index.php/dashboard/index');
    await this.waitForPageLoad();
  }

  /**
   * Verify dashboard is displayed after login
   */
  async verifyDashboardDisplayed(): Promise<void> {
    await expect(this.dashboardHeader, 'Dashboard header should be visible')
      .toBeVisible({ timeout: 15000 });
    console.log('Dashboard successfully displayed');
  }

  /**
   * Verify user is logged in by checking user dropdown
   */
  async verifyUserLoggedIn(): Promise<void> {
    await expect(this.userDropdown, 'User dropdown should be visible')
      .toBeVisible({ timeout: 10000 });
  }

  /**
   * Navigate to PIM module
   */
  async navigateToPIM(): Promise<void> {
    console.log('Navigating to PIM module...');
    await this.pimMenuItem.click();
    await this.waitForPageLoad();
    await expect(this.page).toHaveURL(/.*pim.*/i, { timeout: 10000 });
  }

  /**
   * Perform logout
   */
  async logout(): Promise<void> {
    console.log('Performing logout...');
    await this.userDropdown.click();
    await this.logoutLink.waitFor({ state: 'visible' });
    await this.logoutLink.click();
    await this.waitForPageLoad();
  }

  /**
   * Verify successful logout (redirected to login page)
   */
  async verifyLoggedOut(): Promise<void> {
    await expect(this.page, 'Should redirect to login page after logout')
      .toHaveURL(/.*login.*/i, { timeout: 10000 });
    console.log('Logout successful - redirected to login page');
  }

  /**
   * Verify session is invalidated after logout
   */
  async verifySessionInvalidated(): Promise<void> {
    // Try to navigate to dashboard directly
    await this.navigateTo('/web/index.php/dashboard/index');
    
    // Should redirect to login
    await expect(this.page, 'Session should be invalidated - redirect to login')
      .toHaveURL(/.*login.*/i, { timeout: 10000 });
    
    console.log('Session successfully invalidated');
  }
}

