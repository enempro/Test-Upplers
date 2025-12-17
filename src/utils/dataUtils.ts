import { EmployeeData, TestData } from '../data/types';
import testData from '../data/testData.json';

/**
 * DataUtils - Utility functions for test data management
 */
export class DataUtils {
  /**
   * Load test data from JSON file
   */
  static loadTestData(): TestData {
    return testData as TestData;
  }

  /**
   * Generate a unique employee ID
   */
  static generateUniqueEmployeeId(): string {
    const timestamp = Date.now().toString().slice(-6);
    return `EMP${timestamp}`;
  }

  /**
   * Generate employee data with unique ID
   * @param baseData - Base employee data
   */
  static generateEmployeeWithUniqueId(baseData?: Partial<EmployeeData>): EmployeeData {
    const uniqueId = this.generateUniqueEmployeeId();
    const timestamp = Date.now().toString().slice(-4);
    
    return {
      firstName: baseData?.firstName || `Test${timestamp}`,
      lastName: baseData?.lastName || `User${timestamp}`,
      middleName: baseData?.middleName || '',
      employeeId: baseData?.employeeId || uniqueId,
      profilePicture: baseData?.profilePicture,
      jobTitle: baseData?.jobTitle,
      employmentStatus: baseData?.employmentStatus
    };
  }

}

