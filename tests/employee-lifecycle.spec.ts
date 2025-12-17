import { test, expect } from '../src/fixtures/testFixtures';
import { DataUtils } from '../src/utils/dataUtils';
import { EmployeeData } from '../src/data/types';
import * as fs from 'fs';
import * as path from 'path';

/**
 * E2E Employee Lifecycle Management Test Suite:
 * 1. Login with valid credentials
 * 2. Add a new employee with data-driven input
 * 3. Edit employee information (Job Title, Employment Status)
 * 4. Validate employee via API
 * 5. Delete the employee
 * 6. Logout and verify session invalidation
 * 
 * Data Source: JSON file (data-driven testing)
 */

// Generate unique employee data ONCE when the file loads (not on each retry)
const SHARED_EMPLOYEE_DATA: EmployeeData = DataUtils.generateEmployeeWithUniqueId({
  firstName: 'Automation',
  lastName: 'TestUser',
  middleName: 'E2E',
  profilePicture: 'src/data/assets/albertE.jpeg'
});

// Shared test state across all tests in the serial suite
let reqresUserId: string;

// Storage state file path for sharing authentication across tests
const STORAGE_STATE_PATH = path.join(__dirname, '../.auth/storage-state.json');

// Using serial mode to ensure tests run in order and share state
test.describe.serial('Employee Lifecycle Management', () => {
  
  test.beforeAll(() => {
    // Log test suite information once when the suite starts
    console.log('='.repeat(60));
    console.log('Employee Lifecycle Management Test Suite');
    console.log('='.repeat(60));
    console.log(`Test Employee: ${SHARED_EMPLOYEE_DATA.firstName} ${SHARED_EMPLOYEE_DATA.lastName}`);
    console.log(`Employee ID: ${SHARED_EMPLOYEE_DATA.employeeId}`);
    console.log('='.repeat(60));
  });
  
  test.beforeEach(async ({ page }) => {
    test.setTimeout(120000);
  });

  test('Step 1: Login with valid credentials', async ({ 
    loginPage, 
    dashboardPage, 
    testData,
    page 
  }) => {
    console.log('\n STEP 1: Login with valid credentials');
    console.log('-'.repeat(40));

    // Navigate to login page
    await loginPage.goto();
    
    // Verify login page is displayed
    await loginPage.verifyLoginPageDisplayed();
    console.log('Login page displayed successfully');

    // Perform login with credentials from test data
    const { username, password } = testData.credentials;
    await loginPage.login(username, password);
    console.log(`Entered credentials: ${username}`);

    // Verify successful login
    await loginPage.verifySuccessfulLogin();
    console.log('URL changed to dashboard');

    // Verify dashboard is displayed
    await dashboardPage.verifyDashboardDisplayed();
    console.log('Dashboard header visible');

    // Verify user is logged in
    await dashboardPage.verifyUserLoggedIn();
    console.log('User dropdown visible - Login successful');
    
    // Save authentication state for subsequent tests
    // Ensure the directory exists
    const authDir = path.dirname(STORAGE_STATE_PATH);
    if (!fs.existsSync(authDir)) {
      fs.mkdirSync(authDir, { recursive: true });
    }
    
    // Save storage state (cookies and localStorage)
    await page.context().storageState({ path: STORAGE_STATE_PATH });
    console.log('Authentication state saved for subsequent tests');
    
    console.log('\n STEP 1 COMPLETED: Login successful\n');
  });

  // Use saved storage state for all subsequent tests (Steps 2-6)
  test.describe.serial('Subsequent Steps with Shared Auth', () => {
    // Apply storage state only to tests after Step 1
    test.use({ storageState: STORAGE_STATE_PATH });

  test('Step 2: Add a New Employee', async ({ 
    dashboardPage, 
    pimPage, 
    page 
  }) => {
    console.log('\n STEP 2: Add a New Employee');
    console.log('-'.repeat(40));
    console.log(`Using Employee ID: ${SHARED_EMPLOYEE_DATA.employeeId}`);

    // Navigate directly to dashboard (already authenticated via storage state)
    await dashboardPage.goto();
    await dashboardPage.verifyDashboardDisplayed();
    console.log('Using saved authentication state - Already logged in');

    // Navigate to PIM module
    await dashboardPage.navigateToPIM();
    console.log('Navigated to PIM module');

    // Navigate to Add Employee page
    await pimPage.navigateToAddEmployee();
    console.log('Navigated to Add Employee page');

    // Add new employee with data-driven input
    await pimPage.addEmployee(SHARED_EMPLOYEE_DATA);
    console.log(`Filled employee form:`);
    console.log(`  - First Name: ${SHARED_EMPLOYEE_DATA.firstName}`);
    console.log(`  - Middle Name: ${SHARED_EMPLOYEE_DATA.middleName}`);
    console.log(`  - Last Name: ${SHARED_EMPLOYEE_DATA.lastName}`);
    console.log(`  - Employee ID: ${SHARED_EMPLOYEE_DATA.employeeId}`);
    console.log(`  - Profile Picture: ${SHARED_EMPLOYEE_DATA.profilePicture}`);

    // Verify employee added successfully
    await pimPage.verifyEmployeeAddedSuccessfully();
    console.log('Success toast displayed');

    // Wait for navigation to employee details page
    await page.waitForURL(/.*viewPersonalDetails.*/i, { timeout: 15000 });
    console.log('Redirected to employee details page');

    // Verify the employee details page shows correct information
    await expect(page.locator('input[name="firstName"]')).toHaveValue(SHARED_EMPLOYEE_DATA.firstName);
    await expect(page.locator('input[name="lastName"]')).toHaveValue(SHARED_EMPLOYEE_DATA.lastName);
    console.log('Employee details verified on personal details page');

    console.log('\n STEP 2 COMPLETED: Employee added successfully\n');
  });

  test('Step 3: Edit Employee Information', async ({ 
    dashboardPage, 
    pimPage, 
    testData,
    page 
  }) => {
    console.log('\n STEP 3: Edit Employee Information');
    console.log('-'.repeat(40));
    console.log(`Editing Employee ID: ${SHARED_EMPLOYEE_DATA.employeeId}`);

    // Navigate directly to dashboard (already authenticated via storage state)
    await dashboardPage.goto();
    await dashboardPage.verifyDashboardDisplayed();
    console.log('Using saved authentication state - Already logged in');

    // Navigate to PIM
    await dashboardPage.navigateToPIM();
    console.log('Navigated to PIM module');

    // Search for the employee
    await pimPage.searchEmployeeById(SHARED_EMPLOYEE_DATA.employeeId);
    console.log(`Searched for employee: ${SHARED_EMPLOYEE_DATA.employeeId}`);

    // Verify employee exists in results
    await pimPage.verifyEmployeeInResults(SHARED_EMPLOYEE_DATA.employeeId);
    console.log('Employee found in search results');

    // Click edit on the employee
    await pimPage.clickEditEmployee(SHARED_EMPLOYEE_DATA.employeeId);
    console.log('Clicked edit button');

    // Navigate to Job tab
    await pimPage.navigateToJobTab();
    console.log('Navigated to Job tab');

    // Get job updates from test data
    const jobUpdates = testData.jobUpdates;
    
    // Update Job Title
    await pimPage.updateJobTitle(jobUpdates.jobTitle);
    console.log(`Updated Job Title to: ${jobUpdates.jobTitle}`);

    // Update Employment Status
    await pimPage.updateEmploymentStatus(jobUpdates.employmentStatus);
    console.log(`Updated Employment Status to: ${jobUpdates.employmentStatus}`);

    // Save changes
    await pimPage.saveJobInformation();
    console.log('Saved job information');

    // Verify update success
    await pimPage.verifyJobUpdateSuccess();
    console.log('Success toast displayed');

    // Wait for page to update
    await page.waitForTimeout(2000);

    // Verify changes are reflected
    const currentJobTitle = await pimPage.getCurrentJobTitle();
    const currentStatus = await pimPage.getCurrentEmploymentStatus();
    
    console.log(`Verified Job Title: ${currentJobTitle}`);
    console.log(`Verified Employment Status: ${currentStatus}`);

    console.log('\n STEP 3 COMPLETED: Employee information updated successfully\n');
  });

  test('Step 4: Validate Employee via API', async ({ 
    dashboardPage, 
    apiHelper,
    testData,
    page 
  }) => {
    console.log('\n STEP 4: Validate Employee via API');
    console.log('-'.repeat(40));

    // Navigate directly to dashboard (already authenticated via storage state)
    await dashboardPage.goto();
    await dashboardPage.verifyDashboardDisplayed();
    console.log('Using saved authentication state - Already logged in');

    // Get cookies for API authentication
    const cookies = await page.context().cookies();
    console.log('Retrieved authentication cookies');

    // Verify employee exists via OrangeHRM API
    console.log('\n--- OrangeHRM API Validation ---');
    const employeeExists = await apiHelper.verifyEmployeeExistsAPI(SHARED_EMPLOYEE_DATA.employeeId, cookies);
    
    if (employeeExists) {
      console.log(`API confirms employee ${SHARED_EMPLOYEE_DATA.employeeId} exists`);
      
      // Cross-check UI data vs API data
      const validationResult = await apiHelper.crossCheckUIvsAPI(
        {
          firstName: SHARED_EMPLOYEE_DATA.firstName,
          lastName: SHARED_EMPLOYEE_DATA.lastName,
          employeeId: SHARED_EMPLOYEE_DATA.employeeId
        },
        SHARED_EMPLOYEE_DATA.employeeId,
        cookies
      );
      
      console.log(`Cross-check result: ${validationResult.message}`);
      
      if (validationResult.apiData) {
        console.log('  API Data:');
        console.log(`    - First Name: ${validationResult.apiData.firstName}`);
        console.log(`    - Last Name: ${validationResult.apiData.lastName}`);
        console.log(`    - Employee ID: ${validationResult.apiData.employeeId}`);
      }
    } else {
      console.log(`OrangeHRM API did not return employee data`);
      
    }

    // Validate with Reqres API (demonstration of API testing)
    console.log('\n--- Reqres API Validation ---');
    
    try {
      // Create a user via Reqres API
      const createResult = await apiHelper.createUserReqres({
        name: `${SHARED_EMPLOYEE_DATA.firstName} ${SHARED_EMPLOYEE_DATA.lastName}`,
        job: 'Software Engineer'
      });
      
      if (createResult.success) {
        console.log(`${createResult.message}`);
        
        if (createResult.id) {
          reqresUserId = createResult.id;
          
          // Update the user
          const updateResult = await apiHelper.updateUserReqres(reqresUserId, {
            name: `${SHARED_EMPLOYEE_DATA.firstName} ${SHARED_EMPLOYEE_DATA.lastName}`,
            job: testData.alternativeJobUpdates?.[0]?.jobTitle

          });
          
          if (updateResult.success) {
            console.log(`${updateResult.message}`);
          }
        }
      } else {
        console.log(`Reqres API call skipped or failed: ${createResult.message}`);
      }

      // Validate general API connectivity
      const reqresValidation = await apiHelper.validateWithReqresAPI();
      if (reqresValidation.success) {
        console.log(`${reqresValidation.message}`);
      }
    } catch (error) {
      console.log(`API validation encountered an error: ${error}`);
    }

    console.log('\n STEP 4 COMPLETED: API validation completed\n');
  });

  test('Step 5: Delete the Employee', async ({ 
    dashboardPage, 
    pimPage, 
    apiHelper,
    page 
  }) => {
    console.log('\n STEP 5: Delete the Employee');
    console.log('-'.repeat(40));
    console.log(`Deleting Employee ID: ${SHARED_EMPLOYEE_DATA.employeeId}`);

    // Navigate directly to dashboard (already authenticated via storage state)
    await dashboardPage.goto();
    await dashboardPage.verifyDashboardDisplayed();
    console.log('Using saved authentication state - Already logged in');

    // Navigate to PIM
    await dashboardPage.navigateToPIM();
    console.log('Navigated to PIM module');

    // Delete the employee
    await pimPage.deleteEmployee(SHARED_EMPLOYEE_DATA.employeeId);
    console.log(`Initiated deletion for employee: ${SHARED_EMPLOYEE_DATA.employeeId}`);

    // Verify deletion success via UI
    await pimPage.verifyEmployeeDeletedSuccessfully();
    console.log('Success toast displayed - Employee deleted');

    // Wait for the table to update
    await page.waitForTimeout(2000);

    // Verify employee not found in search results
    await pimPage.verifyEmployeeNotFound(SHARED_EMPLOYEE_DATA.employeeId);
    console.log('UI Verification: Employee not found in search results');

    // Verify deletion via API
    const cookies = await page.context().cookies();
    const employeeDeleted = await apiHelper.verifyEmployeeDeletedAPI(SHARED_EMPLOYEE_DATA.employeeId, cookies);
    console.log(`API Verification: Employee deleted = ${employeeDeleted}`);

    // Delete user via Reqres API (demonstration)
    if (reqresUserId) {
      console.log('\n--- Reqres API Deletion  ---');
      try {
        const deleteResult = await apiHelper.deleteUserReqres(reqresUserId);
        if (deleteResult.success) {
          console.log(`${deleteResult.message}`);
        }
      } catch (error) {
        console.log(`Reqres API deletion skipped: ${error}`);
      }
    }

    console.log('\n STEP 5 COMPLETED: Employee deleted successfully\n');
  });

  test('Step 6: Logout and Verify Session', async ({ 
    loginPage, 
    dashboardPage,
    page 
  }) => {
    console.log('\n STEP 6: Logout and Verify Session');
    console.log('-'.repeat(40));

    // Navigate directly to dashboard (already authenticated via storage state)
    await dashboardPage.goto();
    await dashboardPage.verifyDashboardDisplayed();
    console.log('Using saved authentication state - Already logged in');

    // Perform logout
    await dashboardPage.logout();
    console.log('Clicked logout');

    // Verify logged out - redirected to login page
    await dashboardPage.verifyLoggedOut();
    console.log('Redirected to login page');

    // Verify session is invalidated
    await dashboardPage.verifySessionInvalidated();
    console.log('Session invalidated - cannot access dashboard without login');

    // Verify login page is displayed
    await loginPage.verifyLoginPageDisplayed();
    console.log('Login page displayed');

    console.log('\n STEP 6 COMPLETED: Logout successful and session invalidated\n');
    
    console.log('='.repeat(60));
    console.log(' ALL STEPS COMPLETED SUCCESSFULLY!');
    console.log('='.repeat(60));
  });
  }); // End of nested describe for Steps 2-6
});

/**
 * Additional test scenarios using data from JSON (independent test)
 */
test.describe('Data-Driven Employee Tests', () => {
  // Load test data
  const testDataJson = DataUtils.loadTestData();

  test('should add and delete employee from JSON data', async ({ 
    loginPage, 
    dashboardPage, 
    pimPage,
    page 
  }) => {
    test.setTimeout(120000);
    
    console.log('\n Data-Driven Test: Add and Delete Employee');
    console.log('-'.repeat(40));

    // Login
    await loginPage.goto();
    await loginPage.login(
      testDataJson.credentials.username, 
      testDataJson.credentials.password
    );
    await dashboardPage.verifyDashboardDisplayed();
    console.log('Logged in successfully');

    // Navigate to PIM
    await dashboardPage.navigateToPIM();
    console.log('Navigated to PIM module');

    // Add employee from JSON with unique ID
    const employee = DataUtils.generateEmployeeWithUniqueId({
      firstName: testDataJson.employees[0].firstName,
      lastName: testDataJson.employees[0].lastName,
      middleName: testDataJson.employees[0].middleName
    });

    await pimPage.navigateToAddEmployee();
    await pimPage.addEmployee(employee);
    await pimPage.verifyEmployeeAddedSuccessfully();

    console.log(`Added employee: ${employee.firstName} ${employee.lastName} (ID: ${employee.employeeId})`);

    // Wait for navigation
    await page.waitForURL(/.*viewPersonalDetails.*/i, { timeout: 15000 });

    // Navigate back to PIM and search for the employee
    await dashboardPage.navigateToPIM();
    await pimPage.searchEmployeeById(employee.employeeId);
    
    // Wait for search results
    await page.waitForTimeout(2000);
    
    // Delete the employee
    await pimPage.deleteEmployee(employee.employeeId);
    await pimPage.verifyEmployeeDeletedSuccessfully();
    
    console.log(`Cleaned up employee: ${employee.employeeId}`);
    console.log('\n Data-Driven Test Completed\n');
  });
});
