import { Page, Locator, expect } from '@playwright/test';

/**
 * BasePage - Abstract base class for all page objects
 * 
 * Provides common functionality shared across all pages:
 * - Navigation helpers
 * - Wait utilities
 * - Common assertions
 * - Screenshot capture
 */
export abstract class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL path
   * @param path - URL path relative to base URL
   */
  async navigateTo(path: string): Promise<void> {
    await this.page.goto(path, { waitUntil: 'networkidle' });
  }

  /**
   * Wait for page to be fully loaded
   */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Fill input field with text after clearing it
   * @param locator - Playwright locator
   * @param text - Text to fill
   */
  async fillInput(locator: Locator, text: string): Promise<void> {
    await locator.clear();
    await locator.fill(text);
  }

  /**
   * Wait for loading spinner to disappear
   */
  async waitForLoaderToDisappear(): Promise<void> {
    const loader = this.page.locator('.oxd-loading-spinner, .oxd-form-loader');
    try {
      await loader.waitFor({ state: 'hidden', timeout: 15000 });
    } catch {
      // Loader might not appear, continue
    }
  }

  /**
   * Get text content from element
   * @param locator - Playwright locator
   */
  async getTextContent(locator: Locator): Promise<string> {
    return (await locator.textContent()) || '';
  }

  /**
   * Check if element is visible
   * @param locator - Playwright locator
   */
  async isVisible(locator: Locator): Promise<boolean> {
    try {
      return await locator.isVisible();
    } catch {
      return false;
    }
  }
}

