/**
 * Type definitions for the OrangeHRM Automation Framework
 */

/**
 * Employee data structure for creating/updating employees
 */
export interface EmployeeData {
  firstName: string;
  lastName: string;
  middleName?: string;
  employeeId: string;
  profilePicture?: string;
  jobTitle?: string;
  employmentStatus?: string;
}

/**
 * Login credentials structure
 */
export interface LoginCredentials {
  username: string;
  password: string;
}

/**
 * Job information for employee updates
 */
export interface JobInfo {
  jobTitle: string;
  jobCategory?: string;
  subUnit?: string;
  location?: string;
  employmentStatus: string;
  startDate?: string;
  endDate?: string;
}

/**
 * API response structure for employee data
 */
export interface EmployeeAPIResponse {
  data: {
    empNumber?: number;
    employeeId: string;
    firstName: string;
    middleName?: string;
    lastName: string;
    terminationId?: number | null;
  };
  meta?: Record<string, unknown>;
  rels?: unknown[];
}

/**
 * API response for employee list
 */
export interface EmployeeListAPIResponse {
  data: EmployeeAPIResponse[];
  meta: {
    total: number;
  };
}

/**
 * Test data container for data-driven tests
 */
export interface TestData {
  credentials: LoginCredentials;
  employees: EmployeeData[];
  jobUpdates: JobInfo;
  alternativeJobUpdates?: JobInfo[];
}

/**
 * API validation result
 */
export interface APIValidationResult {
  success: boolean;
  message: string;
  uiData?: Partial<EmployeeData>;
  apiData?: Partial<EmployeeData>;
  differences?: string[];
}

