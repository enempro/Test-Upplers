import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright Configuration for OrangeHRM Automation Framework
 * 
 * Features:
 * - HTML Report generation
 * - Video recording on failure
 * - Screenshot capture
 * - Trace collection for debugging
 */
export default defineConfig({
  // Test directory
  testDir: './tests',

  // Maximum time one test can run
  timeout: 60000,

  // Expect timeout
  expect: {
    timeout: 10000
  },

  // Run tests in files in parallel
  fullyParallel: false,

  // Fail the build on CI if you accidentally left test.only in the source code
  forbidOnly: !!process.env.CI,

  // Retry on CI only
  retries: process.env.CI ? 0 : 1,

  // Number of workers
  workers: 1,

  // Reporter configuration - HTML report with video
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['list'],
    ['json', { outputFile: 'test-results/results.json' }]
  ],

  // Shared settings for all projects
  use: {
    // Base URL for the application
    baseURL: 'https://opensource-demo.orangehrmlive.com',

    // Collect trace when retrying the failed test
    trace: 'on-first-retry',

    // Record video for all tests
    video: 'on',

    // Capture screenshot on failure
    screenshot: 'on',

    // Browser context options
    viewport: { width: 1920, height: 1080 },

    // Action timeout
    actionTimeout: 15000,

    // Navigation timeout
    navigationTimeout: 30000,

    // Ignore HTTPS errors
    ignoreHTTPSErrors: true,
  },

  // Configure projects for different browsers
  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        launchOptions: {
          slowMo: 100, // Slow down actions for better visibility
        }
      },
    },
    // Uncomment to test on other browsers
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],

  // Output folder for test artifacts
  outputDir: 'test-results/',
});

