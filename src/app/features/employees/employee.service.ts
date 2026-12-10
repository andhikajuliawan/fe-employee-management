import { Injectable, signal } from '@angular/core';
import { EMPLOYEE_GROUPS } from './employee.mock';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private readonly employeeGroups = signal<string[]>([...EMPLOYEE_GROUPS]);

  getEmployeeGroups(): string[] {
    return this.employeeGroups();
  }
}
