export interface Employee {
  id: string;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  birthDate: string;
  basicSalary: number;
  status: EmployeeStatus;
  group: string;
  description: string;
}

export type EmployeeStatus = 'Active' | 'Inactive';
