import { APIRequestContext, expect } from '@playwright/test';
import { EmployeeAPIResponse, APIValidationResult, EmployeeData } from '../data/types';

/**
 * APIHelper - Utility class for API interactions and validations
 * 
 * This helper also integrates with Reqres API for demonstration purposes.
 */
export class APIHelper {
  private apiContext: APIRequestContext;
  private baseUrl: string;

  constructor(apiContext: APIRequestContext, baseUrl: string = 'https://opensource-demo.orangehrmlive.com') {
    this.apiContext = apiContext;
    this.baseUrl = baseUrl;
  }

  /**
   * Get authentication cookie/token from browser context
   * @param cookies - Cookies from browser context
   */
  getCookieHeader(cookies: Array<{ name: string; value: string }>): string {
    return cookies.map(c => `${c.name}=${c.value}`).join('; ');
  }

  /**
   * Search for employee via API
   * @param employeeId - Employee ID to search
   * @param cookies - Authentication cookies
   */
  async searchEmployeeAPI(employeeId: string, cookies: Array<{ name: string; value: string }>): Promise<EmployeeAPIResponse | null> {
    try {
      console.log(`API: Searching for employee with ID: ${employeeId}`);
      
      const response = await this.apiContext.get(
        `${this.baseUrl}/web/index.php/api/v2/pim/employees`,
        {
          params: {
            employeeId: employeeId,
            limit: 50
          },
          headers: {
            'Cookie': this.getCookieHeader(cookies),
            'Accept': 'application/json',
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.ok()) {
        const data = await response.json();
        console.log(`API Response: Found ${data.data?.length || 0} employees`);
        
        if (data.data && data.data.length > 0) {
          // Find exact match
          const employee = data.data.find((emp: EmployeeAPIResponse['data']) => 
            emp.employeeId === employeeId
          );
          return employee ? { data: employee } : null;
        }
      } else {
        console.log(`API Error: ${response.status()} - ${response.statusText()}`);
      }
      
      return null;
    } catch (error) {
      console.error('API Search Error:', error);
      return null;
    }
  }

  /**
   * Verify employee exists via API
   * @param employeeId - Employee ID to verify
   * @param cookies - Authentication cookies
   */
  async verifyEmployeeExistsAPI(employeeId: string, cookies: Array<{ name: string; value: string }>): Promise<boolean> {
    const employee = await this.searchEmployeeAPI(employeeId, cookies);
    const exists = employee !== null;
    console.log(`API Verification: Employee ${employeeId} exists = ${exists}`);
    return exists;
  }

  /**
   * Verify employee deleted via API
   * @param employeeId - Employee ID to verify deletion
   * @param cookies - Authentication cookies
   */
  async verifyEmployeeDeletedAPI(employeeId: string, cookies: Array<{ name: string; value: string }>): Promise<boolean> {
    const employee = await this.searchEmployeeAPI(employeeId, cookies);
    const deleted = employee === null;
    console.log(`API Verification: Employee ${employeeId} deleted = ${deleted}`);
    return deleted;
  }

  /**
   * Cross-check UI data against API data
   * @param uiData - Data from UI
   * @param employeeId - Employee ID
   * @param cookies - Authentication cookies
   */
  async crossCheckUIvsAPI(
    uiData: Partial<EmployeeData>,
    employeeId: string,
    cookies: Array<{ name: string; value: string }>
  ): Promise<APIValidationResult> {
    console.log('Cross-checking UI data against API...');
    
    const apiEmployee = await this.searchEmployeeAPI(employeeId, cookies);
    
    if (!apiEmployee) {
      return {
        success: false,
        message: `Employee ${employeeId} not found in API`,
        uiData
      };
    }

    const differences: string[] = [];
    const apiData = apiEmployee.data;

    // Compare fields
    if (uiData.firstName && uiData.firstName !== apiData.firstName) {
      differences.push(`First Name: UI="${uiData.firstName}" vs API="${apiData.firstName}"`);
    }
    if (uiData.lastName && uiData.lastName !== apiData.lastName) {
      differences.push(`Last Name: UI="${uiData.lastName}" vs API="${apiData.lastName}"`);
    }
    if (uiData.employeeId && uiData.employeeId !== apiData.employeeId) {
      differences.push(`Employee ID: UI="${uiData.employeeId}" vs API="${apiData.employeeId}"`);
    }

    const success = differences.length === 0;
    
    return {
      success,
      message: success 
        ? 'UI and API data match successfully' 
        : `Data mismatch found: ${differences.join(', ')}`,
      uiData,
      apiData: {
        firstName: apiData.firstName,
        lastName: apiData.lastName,
        employeeId: apiData.employeeId,
        middleName: apiData.middleName
      },
      differences
    };
  }

  /**
   * Validate employee using Reqres API (alternative/fallback)
   * This demonstrates API testing with a public test API
   */
  async validateWithReqresAPI(): Promise<{ success: boolean; message: string; data?: unknown }> {
    console.log('Validating with Reqres API (demonstration)...');
    
    try {
      // Get users from Reqres API
      const response = await this.apiContext.get('https://reqres.in/api/users?page=1', {
        timeout: 10000
      });
      
      if (!response.ok()) {
        return {
          success: false,
          message: `Reqres API returned status ${response.status()}`
        };
      }
      
      const data = await response.json();
      
      return {
        success: true,
        message: `Reqres API validation successful - Retrieved ${data.data?.length || 0} users`,
        data: data.data
      };
    } catch (error) {
      return {
        success: false,
        message: `Reqres API validation failed: ${error}`
      };
    }
  }

  /**
   * Create user via Reqres API (demonstration)
   * @param userData - User data to create
   */
  async createUserReqres(userData: { name: string; job: string }): Promise<{ success: boolean; id?: string; message: string }> {
    console.log('Creating user via Reqres API...');
    
    try {
      const response = await this.apiContext.post('https://reqres.in/api/users', {
        data: userData,
        timeout: 10000
      });
      
      if (!response.ok()) {
        return {
          success: false,
          message: `Reqres API returned status ${response.status()}`
        };
      }
      
      const data = await response.json();
      
      return {
        success: true,
        id: data.id,
        message: `User created successfully with ID: ${data.id}`
      };
    } catch (error) {
      return {
        success: false,
        message: `Failed to create user: ${error}`
      };
    }
  }

  /**
   * Update user via Reqres API (demonstration)
   * @param userId - User ID to update
   * @param userData - Updated user data
   */
  async updateUserReqres(userId: string, userData: { name?: string; job?: string }): Promise<{ success: boolean; message: string }> {
    console.log(`Updating user ${userId} via Reqres API...`);
    
    try {
      const response = await this.apiContext.put(`https://reqres.in/api/users/${userId}`, {
        data: userData,
        timeout: 10000
      });
      
      if (!response.ok()) {
        return {
          success: false,
          message: `Reqres API update returned status ${response.status()}`
        };
      }
      
      return {
        success: true,
        message: `User ${userId} updated successfully`
      };
    } catch (error) {
      return {
        success: false,
        message: `Failed to update user: ${error}`
      };
    }
  }

  /**
   * Delete user via Reqres API (demonstration)
   * @param userId - User ID to delete
   */
  async deleteUserReqres(userId: string): Promise<{ success: boolean; message: string }> {
    console.log(`Deleting user ${userId} via Reqres API...`);
    
    try {
      const response = await this.apiContext.delete(`https://reqres.in/api/users/${userId}`, {
        timeout: 10000
      });
      
      // Reqres returns 204 for successful deletion
      if (response.status() === 204) {
        return {
          success: true,
          message: `User ${userId} deleted successfully`
        };
      }
      
      return {
        success: false,
        message: `Unexpected status ${response.status()} for deletion`
      };
    } catch (error) {
      return {
        success: false,
        message: `Failed to delete user: ${error}`
      };
    }
  }
}

