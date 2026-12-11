import { Injectable, signal } from '@angular/core';
import { Employee } from './employee.model';
import { EMPLOYEE_GROUPS, generateEmployees } from './employee.mock';

const STORAGE_KEY = 'employees';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private readonly employeeGroups = signal<string[]>([...EMPLOYEE_GROUPS]);
  private readonly employeeList = signal(this.loadEmployees());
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
    this.save(this.employeeList().filter((employee) => employee.id !== id));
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

    this.save([{ ...data, id: crypto.randomUUID() }, ...this.employeeList()]);
    return true;
  }

  updateEmployee(id: string, data: Omit<Employee, 'id'>): boolean {
    if (this.isUsernameTaken(data.username, id)) {
      return false;
    }

    this.save(
      this.employeeList().map((employee) => (employee.id === id ? { ...data, id } : employee)),
    );
    return true;
  }

  private save(list: Employee[]): void {
    this.employeeList.set(list);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  loadEmployees(): Employee[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored) as Employee[];
      }
    } catch (err) {
      console.error(err);
    }

    const employees = generateEmployees();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
    return employees;
  }
}
