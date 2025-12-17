<<<<<<< HEAD
# Test-Upplers
Please find the completed assignment 
=======
# OrangeHRM Automation Framework

A comprehensive Playwright automation framework for testing the OrangeHRM Employee Lifecycle Management functionality. This framework demonstrates industry best practices including Page Object Model (POM), data-driven testing, API validation, and comprehensive reporting.



## Features

- **Page Object Model (POM)**: Clean separation of test logic and page interactions
- **Data-Driven Testing**: Test data loaded from JSON files
- **API Validation**: Cross-validation of UI data against API responses
- **Video Recording**: Full test execution recorded for debugging
- **HTML Reports**: Comprehensive test reports with screenshots and videos
- **TypeScript**: Type-safe code with excellent IDE support
- **Reusable Fixtures**: Pre-configured page objects and utilities
- **Profile Picture Upload**: Support for uploading employee profile pictures
- **Clean Code**: Following coding standards and best practices

## 🎯 Test Scenario

### Employee Lifecycle Management

The test suite automates the complete employee lifecycle in a serial execution mode:

| Step | Description | Validations |
|------|-------------|-------------|
| 1. **Login** | Authenticate with valid credentials | Dashboard visibility, URL change, user dropdown |
| 2. **Add Employee** | Create new employee with profile picture upload | Success toast, record presence, profile picture uploaded |
| 3. **Edit Employee** | Update Job Title and Employment Status | Changes reflected in UI, success confirmation |
| 4. **API Validation** | Verify employee data via OrangeHRM API and Reqres API | UI vs API data consistency, cross-validation |
| 5. **Delete Employee** | Remove employee from system | UI and API confirmation of deletion |
| 6. **Logout** | End session and invalidate | Redirect to login, session invalidation verified |

### Test Credentials
- **Username**: `Admin`
- **Password**: `admin123`
- **URL**: https://opensource-demo.orangehrmlive.com/

### Test Data
- Employee data is generated dynamically with unique IDs
- Profile picture: `src/data/assets/albertE.jpeg`
- Test data loaded from: `src/data/testData.json`

## 📁 Framework Structure

```
upplers/
├── src/
│   ├── pages/                    # Page Object Model classes
│   │   ├── BasePage.ts          # Abstract base page with common methods
│   │   ├── LoginPage.ts          # Login page interactions
│   │   ├── DashboardPage.ts     # Dashboard and navigation
│   │   └── PIMPage.ts            # Employee management (Add/Edit/Delete/Search)
│   │
│   ├── data/                     # Test data files
│   │   ├── types.ts              # TypeScript interfaces and types
│   │   ├── testData.json         # JSON test data (credentials, employees, job updates)
│   │   └── assets/               # Test assets
│   │       └── albertE.jpeg      # Profile picture for employee upload
│   │
│   ├── utils/                    # Utility classes
│   │   ├── APIHelper.ts         # API validation utilities (OrangeHRM & Reqres)
│   │   └── dataUtils.ts         # Data management utilities (unique ID generation)
│   │
│   └── fixtures/                 # Playwright fixtures
│       └── testFixtures.ts      # Custom test fixtures (page objects, API helper, test data)
│
├── tests/                        # Test specifications
│   └── employee-lifecycle.spec.ts  # Main test suite (6-step employee lifecycle)
│
├── .auth/                        # Authentication state (generated)
│   └── storage-state.json       # Saved authentication for test reuse
│
├── playwright-report/            # HTML test reports (generated)
├── test-results/                 # Test artifacts (generated)
│   ├── [test-name]/             # Individual test folders
│   │   └── video.webm           # Video recording for each test
│   └── results.json              # Test results in JSON format
│
├── playwright.config.ts          # Playwright configuration
├── tsconfig.json                 # TypeScript configuration
├── package.json                  # Dependencies and scripts
└── README.md                     # This documentation
```

### Key Files Description

- **BasePage.ts**: Provides common methods like `navigateTo()`, `waitForPageLoad()`, `fillInput()`, `getTextContent()`, `waitForLoaderToDisappear()`
- **LoginPage.ts**: Handles login functionality, credential entry, and login verification
- **DashboardPage.ts**: Manages dashboard navigation, PIM module access, and logout
- **PIMPage.ts**: Comprehensive employee management including add, edit, delete, search with profile picture upload
- **APIHelper.ts**: API validation methods for OrangeHRM API and Reqres API integration
- **dataUtils.ts**: Utility methods for generating unique employee IDs and loading test data
- **testFixtures.ts**: Playwright fixtures that provide pre-initialized page objects and utilities to tests

## 🔧 Prerequisites

Before running the tests, ensure you have the following installed:

1. **Node.js** (v16 or higher)
   ```bash
   node --version  # Should be >= 16.0.0
   ```

2. **npm** (comes with Node.js)
   ```bash
   npm --version
   ```

3. **Internet Connection** (required to access OrangeHRM demo site)

4. **Git** (optional, for cloning the repository)

## 🚀 Setup Instructions

Follow these steps to set up the automation framework:

### Step 1: Navigate to Project Directory

```bash
cd /path/to/upplers
```

Or if you're cloning the repository:
```bash
git clone <repository-url>
cd upplers
```

### Step 2: Install Dependencies

Install all required npm packages:

```bash
npm install
```

This command will:
- Install Playwright test framework
- Install TypeScript and related dependencies
- Install type definitions for Node.js
- Create `node_modules/` directory with all dependencies

**Expected Output:**
```
added 250+ packages in 30s
```

### Step 3: Install Playwright Browsers

Download the browser binaries required for testing:

```bash
npx playwright install
```

This will download:
- Chromium browser
- Firefox browser
- WebKit browser (Safari)

**Note**: This step may take a few minutes depending on your internet connection.

**Expected Output:**
```
Downloading chromium...
Installing browsers...
```

### Step 4: Verify Installation

Verify that Playwright is installed correctly:

```bash
npx playwright --version
```

**Expected Output:**
```
Version 1.40.0
```

Also verify Node.js and npm:
```bash
node --version
npm --version
```

### Step 5: Verify Project Structure

Ensure all required files are present:

```bash
ls -la src/pages/     # Should show BasePage.ts, LoginPage.ts, DashboardPage.ts, PIMPage.ts
ls -la tests/         # Should show employee-lifecycle.spec.ts
ls -la src/data/assets/  # Should show albertE.jpeg
```

### Step 6: (Optional) Clean Previous Test Results

If you have previous test results, clean them:

```bash
npm run clean
```

This removes:
- `test-results/` directory (videos, screenshots)
- `playwright-report/` directory (HTML reports)

## 🏃 How to Run Tests

### Basic Test Execution

#### 1. Run All Tests (Headless Mode - Recommended)

```bash
npm test
```

**What it does:**
- Runs all tests in the `tests/` directory
- Executes in headless mode (browser not visible)
- Generates test reports and videos automatically
- Saves results in `test-results/` directory

**Expected Output:**
```
Running 7 tests using 1 worker

  ✓ tests/employee-lifecycle.spec.ts:49:5:1: Login with valid credentials (45s)
  ✓ tests/employee-lifecycle.spec.ts:101:5:2: Add a New Employee (38s)
  ✓ tests/employee-lifecycle.spec.ts:147:5:3: Edit Employee Information (25s)
  ...
  
  7 passed (120s)
```

#### 2. Run All Tests (Headed Mode - Browser Visible)

```bash
npm run test:headed
```

**What it does:**
- Runs tests with visible browser window
- Useful for debugging and watching test execution
- Slower than headless mode but provides visual feedback

#### 3. Run Specific Test File

```bash
npm run test:employee-lifecycle
```

**What it does:**
- Runs only the employee lifecycle test suite
- Faster execution for focused testing
- Useful when working on specific test scenarios

### Advanced Test Execution Options

#### 4. Run Tests with Debug Mode

```bash
npm run test:debug
```

**What it does:**
- Opens Playwright Inspector
- Allows step-by-step debugging
- Pause execution at breakpoints
- Inspect page state at any point

**Use Case**: When you need to debug a failing test or understand test flow

#### 5. Run Tests with Playwright UI Mode

```bash
npm run test:ui
```

**What it does:**
- Opens interactive Playwright UI
- Watch tests execute in real-time
- Run individual tests with a click
- Great for development and debugging

**Use Case**: Best for test development and exploration

#### 6. Run Tests in Specific Browser

```bash
# Run on Chromium only (default)
npx playwright test --project=chromium

# Run on Firefox
npx playwright test --project=firefox

# Run on WebKit (Safari)
npx playwright test --project=webkit
```

#### 7. Run Specific Test by Name/Pattern

```bash
# Run test matching pattern
npx playwright test -g "Step 1: Login"

# Run test by line number
npx playwright test tests/employee-lifecycle.spec.ts:49
```

#### 8. Run Tests with Custom Options

```bash
# Run with increased timeout (2 minutes)
npx playwright test --timeout=120000

# Run with retries (retry failed tests 2 times)
npx playwright test --retries=2

# Run in parallel (if multiple workers configured)
npx playwright test --workers=2
```

### Clean Test Results

Before running fresh tests, you may want to clean previous results:

```bash
npm run clean
```

**What it does:**
- Deletes `test-results/` directory (all videos, screenshots, traces)
- Deletes `playwright-report/` directory (HTML reports)
- Frees up disk space

**Use Case**: Before running a fresh test suite or when disk space is limited

## Test Reports

### View HTML Report

After running tests, view the comprehensive HTML report:

```bash
npm run report
```

Or open directly:
```bash
npx playwright show-report
```

**What the Report Includes:**
- Test pass/fail status with color coding
- Screenshots on failure (automatic capture)
- Video recordings of complete test execution
- Step-by-step execution logs with timestamps
- Test duration metrics and performance data
- Trace viewer for debugging failed tests
- Test execution timeline

### Report Locations

- **HTML Report**: `playwright-report/index.html`
  - Open in any web browser
  - Click on any test to see detailed execution steps
  - Videos are embedded and playable directly in the browser
  
- **JSON Results**: `test-results/results.json`
  - Machine-readable test results
  - Can be used for CI/CD integration
  - Contains all test metadata

### Accessing Test Artifacts

After test execution, you can find all artifacts in:

```
test-results/
├── employee-lifecycle-Employe-XXXX-Step-1-Login-chromium/
│   ├── video.webm              # Full test video recording
│   └── trace.zip               # Trace file (if trace enabled)
├── employee-lifecycle-Employe-XXXX-Step-2-Add-Employee-chromium/
│   └── video.webm
├── results.json                 # Test results in JSON format
└── .last-run.json              # Last run metadata
```

## Video Recording

Video recording is **enabled by default** for all tests. Every test execution is automatically recorded and saved.

### Configuration

In `playwright.config.ts` (line 52):
```typescript
use: {
  video: 'on',  // Records video for all tests
}
```

**Available Video Options:**
- `'on'` - Record video for all tests (current setting) ✅
- `'off'` - No video recording
- `'on-first-retry'` - Record only when retrying failed tests
- `'retain-on-failure'` - Keep videos only for failed tests

### Video Locations

Videos are automatically saved in the test results directory:

```
test-results/
├── employee-lifecycle-Employe-XXXX-Step-1-Login-chromium/
│   └── video.webm
├── employee-lifecycle-Employe-XXXX-Step-2-Add-Employee-chromium/
│   └── video.webm
├── employee-lifecycle-Employe-XXXX-Step-3-Edit-Employee-chromium/
│   └── video.webm
└── ...
```

### Viewing Videos

**Option 1: Via HTML Report (Recommended)**
```bash
npm run report
```
- Click on any test in the report
- Video is embedded and playable directly in the browser
- No need to download or use external players

**Option 2: Direct File Access**
- Navigate to `test-results/` directory
- Open the test-specific folder (e.g., `employee-lifecycle-Employe-XXXX-Step-1-Login-chromium/`)
- Play `video.webm` with any video player:
  - VLC Media Player
  - Web browser (Chrome, Firefox, Edge)
  - QuickTime (macOS)
  - Windows Media Player (Windows)

**Option 3: Clean Old Videos**
```bash
npm run clean
```
Removes all test results including videos to free up disk space.

**Note**: Videos can be large (several MB per test). Use `npm run clean` periodically to manage disk space.

## 📦 Dependencies

### Development Dependencies

All dependencies are development-only. No production dependencies are required.

| Package | Version | Purpose |
|---------|---------|---------|
| **@playwright/test** | ^1.40.0 | Main test automation framework - provides browser automation, test runner, and reporting |
| **@types/node** | ^20.10.0 | TypeScript type definitions for Node.js - enables type checking for Node.js APIs |
| **ts-node** | ^10.9.2 | TypeScript execution engine for Node.js - allows running TypeScript files directly |
| **typescript** | ^5.3.0 | TypeScript compiler - compiles TypeScript to JavaScript and provides type checking |

### Installation

All dependencies are installed automatically when you run:
```bash
npm install
```

### Dependency Details

- **@playwright/test**: Core framework providing browser automation, assertions, fixtures, and test runner
- **@types/node**: Provides TypeScript definitions for Node.js built-in modules (fs, path, etc.)
- **ts-node**: Enables direct execution of TypeScript files without manual compilation
- **typescript**: Compiles TypeScript code and provides static type checking

### No Production Dependencies

This project has **zero production dependencies** (`dependencies: {}` in package.json), making it lightweight and secure.

## Best Practices Implemented

### 1. Page Object Model (POM)
- Each page has its own class with encapsulated locators and methods
- Locators are private and only exposed through meaningful methods
- Base class (`BasePage`) provides reusable utilities
- Reduces code duplication and improves maintainability

### 2. Clean Code Standards
- **Naming Conventions**: Descriptive method and variable names (e.g., `verifyEmployeeAddedSuccessfully()`)
- **Single Responsibility**: Each method does one thing well
- **DRY Principle**: Reusable utilities and fixtures prevent code duplication
- **Comments**: JSDoc documentation for all public methods
- **Type Safety**: TypeScript ensures type safety throughout the codebase

### 3. Data-Driven Testing
- Test data externalized in JSON files (`src/data/testData.json`)
- Unique IDs generated for each test run to avoid conflicts
- Easy to add new test data without code changes
- Profile picture uploads supported via assets directory

### 4. Test Organization
- Serial test execution for dependent test steps
- Shared test state across test steps
- Authentication state reuse for efficiency
- Clear test naming and structure

### 5. Assertions
- Meaningful assertion messages for debugging
- Multiple validation points per test
- Both UI and API assertions for comprehensive validation
- Cross-validation between UI and API data

### 6. Error Handling
- Graceful error handling with retries
- Detailed error messages with context
- Screenshot capture on failure (automatic)
- Video recording for complete test execution

### 7. Reporting
- HTML reports with full details
- Video recording of test execution
- Console logging for real-time feedback
- JSON results for CI/CD integration

### 8. Configuration
- Centralized Playwright configuration
- Environment-based settings
- Adjustable timeouts and retries
- Browser-specific configurations

##  Troubleshooting

### Common Issues and Solutions

#### 1. Tests Failing to Find Elements

**Symptoms**: Tests timeout waiting for elements

**Solutions**:
- Increase timeout in `playwright.config.ts`:
  ```typescript
  timeout: 120000,  // Increase from 60000
  ```
- Check if the OrangeHRM demo site is accessible:
  ```bash
  curl https://opensource-demo.orangehrmlive.com/
  ```
- Verify network connectivity
- Check if the site structure has changed (locators may need updating)

#### 2. Video Not Recording

**Symptoms**: No video files in `test-results/` directory

**Solutions**:
- Ensure `video: 'on'` in `playwright.config.ts` (line 52)
- Check write permissions in `test-results/` folder
- Verify disk space is available
- Run `npm run clean` and try again

#### 3. Browser Not Launching

**Symptoms**: Error about browser not found

**Solutions**:
- Reinstall Playwright browsers:
  ```bash
  npx playwright install
  ```
- Check system requirements for Playwright
- Verify Node.js version is >= 16.0.0

#### 4. TypeScript Compilation Errors

**Symptoms**: Type errors when running tests

**Solutions**:
- Verify TypeScript is installed: `npm list typescript`
- Check `tsconfig.json` configuration
- Ensure all imports are correct
- Run `npm install` to ensure all dependencies are installed

#### 5. Authentication State Issues

**Symptoms**: Tests failing with authentication errors

**Solutions**:
- Delete `.auth/storage-state.json` and re-run tests
- Verify credentials in `src/data/testData.json`
- Check if the login flow has changed

#### 6. Profile Picture Upload Failing

**Symptoms**: Profile picture not uploading

**Solutions**:
- Verify `src/data/assets/albertE.jpeg` exists
- Check file path in test data
- Ensure file is a valid image format


### Getting Help

1. Check Playwright documentation: https://playwright.dev/docs/intro
2. Verify OrangeHRM demo site: https://opensource-demo.orangehrmlive.com/
3. Review test logs in console output
4. Check HTML report for detailed error information

>>>>>>> 041fff6 (commit changes for upplers)
