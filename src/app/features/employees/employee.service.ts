import { Injectable, signal } from '@angular/core';
import { Employee } from './employee.model';
import { EMPLOYEE_GROUPS, generateEmployees } from './employee.mock';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private readonly employeeGroups = signal<string[]>([...EMPLOYEE_GROUPS]);
  private readonly employeeList = signal(generateEmployees());
  readonly employees = this.employeeList.asReadonly();

  getEmployees(): Employee[] {
    return this.employeeList();
  }

  getEmployeeGroups(): string[] {
    return this.employeeGroups();
  }

  getEmployeeById(id: string): Employee | undefined {
    return this.employeeList().find((employee) => employee.id === id);
  }
}
