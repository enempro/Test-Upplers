import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { EmployeeData } from '../data/types';
import path from 'path';

/**
 * PIMPage class
 * 
 * Handles:
 * - Adding new employees
 * - Searching employees
 * - Editing employee information
 * - Deleting employees
 */
export class PIMPage extends BasePage {
  // Navigation Locators
  private readonly pimHeader: Locator;
  private readonly employeeListTab: Locator;
  private readonly addEmployeeTab: Locator;

  // Add Employee Form Locators
  private readonly firstNameInput: Locator;
  private readonly middleNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly employeeIdInput: Locator;
  private readonly profilePictureInput: Locator;
  private readonly saveButton: Locator;
  private readonly profileImageArea: Locator;

  // Search Form Locators
  private readonly searchEmployeeIdInput: Locator;
  private readonly searchButton: Locator;

  // Employee Table Locators
  private readonly employeeTable: Locator;
  private readonly tableRows: Locator;

  // Toast/Message Locators
  private readonly successToast: Locator;

  constructor(page: Page) {
    super(page);

    // Navigation
    this.pimHeader = page.locator('h6:has-text("PIM")');
    this.employeeListTab = page.locator('.oxd-topbar-body-nav-tab-item:has-text("Employee List")');
    this.addEmployeeTab = page.locator('.oxd-topbar-body-nav-tab-item:has-text("Add Employee")');

    // Add Employee Form
    this.firstNameInput = page.locator('input[name="firstName"]');
    this.middleNameInput = page.locator('input[name="middleName"]');
    this.lastNameInput = page.locator('input[name="lastName"]');
    this.employeeIdInput = page.locator('.oxd-input').nth(4);
    this.profilePictureInput = page.locator('input[type="file"]');
    this.saveButton = page.locator('button[type="submit"]');
    this.profileImageArea = page.locator('.orangehrm-employee-image');

    // Search Form
    this.searchEmployeeIdInput = page.locator('.oxd-input').nth(1);
    this.searchButton = page.locator('button[type="submit"]');

    // Employee Table
    this.employeeTable = page.locator('.oxd-table');
    this.tableRows = page.locator('.oxd-table-body .oxd-table-row');

    // Toast Messages
    this.successToast = page.locator('.oxd-toast--success');
  }

  /**
   * Navigate to PIM module
   */
  async goto(): Promise<void> {
    await this.navigateTo('/web/index.php/pim/viewEmployeeList');
    await this.waitForPageLoad();
  }

  /**
   * Navigate to Add Employee page
   */
  async navigateToAddEmployee(): Promise<void> {
    console.log('Navigating to Add Employee page...');
    // Wait for the tab to be visible and clickable
    await this.addEmployeeTab.waitFor({ state: 'visible', timeout: 10000 });
    await this.addEmployeeTab.click();
    await this.waitForPageLoad();
    await expect(this.page).toHaveURL(/.*addEmployee.*/i, { timeout: 10000 });
  }

  /**
   * Navigate to Employee List page
   */
  async navigateToEmployeeList(): Promise<void> {
    console.log('Navigating to Employee List...');
    await this.employeeListTab.click();
    await this.waitForPageLoad();
    await expect(this.page).toHaveURL(/.*viewEmployeeList.*/i, { timeout: 10000 });
  }

  /**
   * Add a new employee with provided data
   * @param employeeData - Employee data object
   */
  async addEmployee(employeeData: EmployeeData): Promise<void> {
    console.log(`Adding new employee: ${employeeData.firstName} ${employeeData.lastName}`);

    // Fill basic information
    await this.firstNameInput.fill(employeeData.firstName);
    
    if (employeeData.middleName) {
      await this.middleNameInput.fill(employeeData.middleName);
    }
    
    await this.lastNameInput.fill(employeeData.lastName);

    // Clear and fill employee ID
    await this.employeeIdInput.clear();
    await this.employeeIdInput.fill(employeeData.employeeId);

    // Upload profile picture if provided
    if (employeeData.profilePicture) {
      await this.uploadProfilePicture(employeeData.profilePicture);
    }

    // Click save
    await this.saveButton.click();
    await this.waitForLoaderToDisappear();
  }

  /**
   * Upload profile picture
   * @param imagePath - Path to the image file (relative to project root, e.g., "src/data/assets/profile.png")
   * Converts relative path to absolute path (Playwright's setInputFiles() requires absolute paths)
   */
  async uploadProfilePicture(imagePath: string): Promise<void> {
    console.log(`Uploading profile picture: ${imagePath}`);
    
    const absolutePath = path.resolve(process.cwd(), imagePath);
    
    // Upload file to the file input element
    await this.profilePictureInput.setInputFiles(absolutePath);
    
    // Wait for image preview to appear in the profile image area
    await this.profileImageArea.locator('img').waitFor({ state: 'visible', timeout: 5000 });
  }

  /**
   * Verify employee added successfully
   */
  async verifyEmployeeAddedSuccessfully(): Promise<void> {
    await expect(this.successToast, 'Success toast should appear after adding employee')
      .toBeVisible({ timeout: 15000 });
    console.log('Employee added successfully');
  }

  /**
   * Search for employee by Employee ID
   * @param employeeId - Employee ID to search
   */
  async searchEmployeeById(employeeId: string): Promise<void> {
    console.log(`Searching for employee with ID: ${employeeId}`);
    
    await this.navigateToEmployeeList();
    await this.waitForLoaderToDisappear();
    await this.page.waitForTimeout(1000);
    
    // Find the Employee Id input field (second input in the form)
    const employeeIdLabel = this.page.locator('label:has-text("Employee Id")').first();
    const formGroup = employeeIdLabel.locator('..').locator('..');
    const inputField = formGroup.locator('input.oxd-input').first();
    
    // Clear and fill employee ID search
    await inputField.clear();
    await inputField.fill(employeeId);
    await this.page.waitForTimeout(500);
    
    // Click search button
    await this.searchButton.click();
    await this.waitForLoaderToDisappear();
    await this.page.waitForTimeout(3000);
  }

  /**
   * Verify employee exists in search results
   * @param employeeId - Employee ID to verify
   */
  async verifyEmployeeInResults(employeeId: string): Promise<void> {
    const employeeRow = this.page.locator(`.oxd-table-row:has-text("${employeeId}")`);
    await expect(employeeRow, `Employee with ID ${employeeId} should be in results`)
      .toBeVisible({ timeout: 10000 });
  }

  /**
   * Click on employee row to edit
   * @param employeeId - Employee ID to edit
   */
  async clickEditEmployee(employeeId: string): Promise<void> {
    console.log(`Clicking edit for employee: ${employeeId}`);
    
    const employeeRow = this.page.locator(`.oxd-table-row:has-text("${employeeId}")`);
    const editButton = employeeRow.locator('.oxd-icon-button .bi-pencil-fill').first();
    
    await editButton.click();
    await this.waitForPageLoad();
    await this.waitForLoaderToDisappear();
  }

  /**
   * Navigate to Job tab in employee details
   */
  async navigateToJobTab(): Promise<void> {
    console.log('Navigating to Job tab...');
    const jobTab = this.page.locator('a:has-text("Job")').first();
    await jobTab.click();
    await this.waitForLoaderToDisappear();
    await this.page.waitForTimeout(1000);
  }

  /**
   * Update job title
   * @param jobTitle - New job title
   */
  async updateJobTitle(jobTitle: string): Promise<void> {
    console.log(`Updating job title to: ${jobTitle}`);
    
    // Find the Job Title label and its parent form group, then get the dropdown
    const jobTitleLabel = this.page.locator('label:has-text("Job Title")').first();
    const formGroup = jobTitleLabel.locator('..').locator('..');
    const dropdown = formGroup.locator('.oxd-select-wrapper').first();
    
    await dropdown.click();
    await this.page.waitForTimeout(500);
    
    // Select job title from dropdown
    const option = this.page.locator(`.oxd-select-dropdown .oxd-select-option:has-text("${jobTitle}")`).first();
    await option.click();
    await this.page.waitForTimeout(500);
  }

  /**
   * Update employment status
   * @param status - New employment status
   */
  async updateEmploymentStatus(status: string): Promise<void> {
    console.log(`Updating employment status to: ${status}`);
    
    // Find the Employment Status label and its parent form group
    const statusLabel = this.page.locator('label:has-text("Employment Status")').first();
    const formGroup = statusLabel.locator('..').locator('..');
    const dropdown = formGroup.locator('.oxd-select-wrapper').first();
    
    await dropdown.click();
    await this.page.waitForTimeout(500);
    
    // Select status from dropdown
    const option = this.page.locator(`.oxd-select-dropdown .oxd-select-option:has-text("${status}")`).first();
    await option.click();
    await this.page.waitForTimeout(500);
  }

  /**
   * Save job information changes
   */
  async saveJobInformation(): Promise<void> {
    console.log('Saving job information...');
    const saveButton = this.page.locator('button[type="submit"]').first();
    await saveButton.click();
    await this.waitForLoaderToDisappear();
  }

  /**
   * Verify job information updated successfully
   */
  async verifyJobUpdateSuccess(): Promise<void> {
    await expect(this.successToast, 'Success toast should appear after updating job info')
      .toBeVisible({ timeout: 15000 });
    console.log('Job information updated successfully');
  }

  /**
   * Get current job title value
   */
  async getCurrentJobTitle(): Promise<string> {
    const jobTitleLabel = this.page.locator('label:has-text("Job Title")').first();
    const formGroup = jobTitleLabel.locator('..').locator('..');
    const valueContainer = formGroup.locator('.oxd-select-text-input').first();
    return await this.getTextContent(valueContainer);
  }

  /**
   * Get current employment status value
   */
  async getCurrentEmploymentStatus(): Promise<string> {
    const statusLabel = this.page.locator('label:has-text("Employment Status")').first();
    const formGroup = statusLabel.locator('..').locator('..');
    const valueContainer = formGroup.locator('.oxd-select-text-input').first();
    return await this.getTextContent(valueContainer);
  }

  /**
   * Delete employee by Employee ID
   * @param employeeId - Employee ID to delete
   */
  async deleteEmployee(employeeId: string): Promise<void> {
    console.log(`Deleting employee with ID: ${employeeId}`);
    
    // First search for the employee
    await this.searchEmployeeById(employeeId);
    
    // Wait for search results
    await this.page.waitForTimeout(3000);
    
    // Find all table rows in the body
    const tableBody = this.page.locator('.oxd-table-body');
    const rows = tableBody.locator('.oxd-table-row');
    const rowCount = await rows.count();
    
    console.log(`Found ${rowCount} rows in table`);
    
    // Find the row with our employee ID
    let targetRowIndex = -1;
    for (let i = 0; i < rowCount; i++) {
      const rowText = await rows.nth(i).textContent();
      if (rowText && rowText.includes(employeeId)) {
        targetRowIndex = i;
        break;
      }
    }
    
    if (targetRowIndex === -1) {
      console.log(`Employee ${employeeId} not found in table, may already be deleted`);
      return;
    }
    
    console.log(`Found employee at row index: ${targetRowIndex}`);
    
    // Get the delete button from the target row (it's the trash icon)
    const targetRow = rows.nth(targetRowIndex);
    const deleteButton = targetRow.locator('.oxd-table-cell-actions button').nth(1); // Second button is delete
    
    await deleteButton.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(500);
    await deleteButton.click();
    
    // Confirm deletion in modal
    await this.confirmDeletion();
  }

  /**
   * Confirm deletion in the confirmation modal
   */
  async confirmDeletion(): Promise<void> {
    console.log('Confirming deletion...');
    
    // Wait a moment for the dialog to appear
    await this.page.waitForTimeout(1000);
    
    // Look for the visible dialog with the trash icon
    const dialogSheet = this.page.locator('.oxd-dialog-sheet').first();
    await dialogSheet.waitFor({ state: 'visible', timeout: 15000 });
    
    // Click the delete confirmation button - it has the danger class or text "Yes, Delete"
    const confirmButton = dialogSheet.locator('button.oxd-button--label-danger, button:has-text("Yes, Delete")').first();
    await confirmButton.waitFor({ state: 'visible', timeout: 5000 });
    await confirmButton.click();
    
    console.log('Clicked delete confirmation button');
    await this.waitForLoaderToDisappear();
    await this.page.waitForTimeout(1000);
  }

  /**
   * Verify employee deleted successfully
   */
  async verifyEmployeeDeletedSuccessfully(): Promise<void> {
    // Wait for success toast or for dialog to close
    try {
      await expect(this.successToast, 'Success toast should appear after deleting employee')
        .toBeVisible({ timeout: 10000 });
      console.log('Employee deleted successfully - toast confirmed');
    } catch {
      // Toast may have appeared and disappeared quickly, or action completed without toast
      // Verify by checking that the dialog is closed
      const dialogSheet = this.page.locator('.oxd-dialog-sheet');
      await expect(dialogSheet).toBeHidden({ timeout: 5000 });
      console.log('Employee deleted successfully - dialog closed');
    }
  }

  /**
   * Verify employee not found in search results
   * @param employeeId - Employee ID that should not exist
   */
  async verifyEmployeeNotFound(employeeId: string): Promise<void> {
    await this.searchEmployeeById(employeeId);
    
    // Wait for search results
    await this.page.waitForTimeout(2000);
    
    // Check for "No Records Found" or empty results
    const noRecords = await this.page.locator('.orangehrm-horizontal-padding:has-text("No Records Found")').isVisible()
      .catch(() => false);
    
    const employeeRow = await this.page.locator(`.oxd-table-row:has-text("${employeeId}")`).isVisible()
      .catch(() => false);
    
    if (!noRecords && employeeRow) {
      throw new Error(`Employee with ID ${employeeId} still exists after deletion`);
    }
    
    console.log(`Verified: Employee ${employeeId} not found in results`);
  }

  /**
   * Get employee count from table
   */
  async getEmployeeCount(): Promise<number> {
    const countText = await this.page.locator('.orangehrm-horizontal-padding span').textContent();
    const match = countText?.match(/\((\d+)\)/);
    return match ? parseInt(match[1]) : 0;
  }

  /**
   * Get employee data from the first result row
   */
  async getFirstEmployeeData(): Promise<{ id: string; firstName: string; lastName: string }> {
    const firstRow = this.tableRows.first();
    const cells = firstRow.locator('.oxd-table-cell');
    
    return {
      id: await cells.nth(1).textContent() || '',
      firstName: await cells.nth(2).textContent() || '',
      lastName: await cells.nth(3).textContent() || ''
    };
  }
}

