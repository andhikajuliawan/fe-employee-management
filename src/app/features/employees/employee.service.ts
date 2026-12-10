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

  deleteEmployee(id: string): void {
    this.employeeList.update((list) => list.filter((employee) => employee.id !== id));
  }

  isUsernameTaken(username: string, excludeId?: string): boolean {
    const normalized = username.trim().toLowerCase();
    return this.employeeList().some(
      (employee) => employee.username.toLowerCase() === normalized && employee.id !== excludeId,
    );
  }

  addEmployee(data: Omit<Employee, 'id'>): boolean {
    if (this.isUsernameTaken(data.username)) {
      return false;
    }

    this.employeeList.update((list) => [{ ...data, id: crypto.randomUUID() }, ...list]);
    return true;
  }

  updateEmployee(id: string, data: Omit<Employee, 'id'>): boolean {
    if (this.isUsernameTaken(data.username, id)) {
      return false;
    }

    this.employeeList.update((list) =>
      list.map((employee) => (employee.id === id ? { ...data, id } : employee)),
    );
    return true;
  }
}
