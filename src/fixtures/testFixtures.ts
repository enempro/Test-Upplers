import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { PIMPage } from '../pages/PIMPage';
import { APIHelper } from '../utils/APIHelper';
import testData from '../data/testData.json';

/**
 * test fixtures
 * 
 * Provides pre-initialized page objects and utilities
 */
export type TestFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  pimPage: PIMPage;
  apiHelper: APIHelper;
  testData: typeof testData;
};

/**
 * Custom test fixture with page objects
 */
export const test = base.extend<TestFixtures>({
  // Login Page fixture
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  // Dashboard Page fixture
  dashboardPage: async ({ page }, use) => {
    const dashboardPage = new DashboardPage(page);
    await use(dashboardPage);
  },

  // PIM Page fixture
  pimPage: async ({ page }, use) => {
    const pimPage = new PIMPage(page);
    await use(pimPage);
  },

  // API Helper fixture
  apiHelper: async ({ request }, use) => {
    const apiHelper = new APIHelper(request);
    await use(apiHelper);
  },

  // Test Data fixture
  testData: async ({}, use) => {
    await use(testData);
  }
});

export { expect };

