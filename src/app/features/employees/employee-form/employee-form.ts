import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { EmployeeService } from '../employee.service';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeStatus } from '../employee.model';
import { SnackbarService } from '../../../shared/snackbar/snackbar.service';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { formatDate } from '@angular/common';

function parseIsoDate(value: string): Date {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function groupValidator(groups: string[]) {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value ?? '').trim();
    return groups.includes(value) ? null : { group: true };
  };
}
@Component({
  imports: [
    ReactiveFormsModule,
    MatAutocompleteModule,
    MatButtonModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
  ],
  selector: 'app-employee-form',
  styleUrl: './employee-form.scss',
  templateUrl: './employee-form.html',
})
export class EmployeeForm {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly employeeService = inject(EmployeeService);
  private readonly snackBarService = inject(SnackbarService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  private readonly employeeId = this.route.snapshot.paramMap.get('id');
  private readonly groups = this.employeeService.getEmployeeGroups();
  protected readonly isEdit = this.employeeId !== null;
  protected readonly today = new Date();
  protected readonly statuses: EmployeeStatus[] = ['Active', 'Inactive'];

  protected readonly form = this.formBuilder.group({
    username: ['', Validators.required],
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    birthDate: this.formBuilder.control<Date | null>(null, Validators.required),
    basicSalary: this.formBuilder.control<number | null>(null, [
      Validators.required,
      Validators.min(0),
    ]),
    status: ['', Validators.required],
    group: ['', [Validators.required, groupValidator(this.groups)]],
    description: ['', Validators.required],
  });

  protected filterGroups(): string[] {
    const keyword = this.form.controls.group.value.trim().toLowerCase();

    return keyword
      ? this.groups.filter((group) => group.toLowerCase().includes(keyword))
      : this.groups;
  }

  constructor() {
    if (!this.employeeId) {
      return;
    }

    const employee = this.employeeService.getEmployeeById(this.employeeId);
    if (!employee) {
      this.snackBarService.error('Gagal', 'Data Karyawan tidak ditemukan');
      this.router.navigateByUrl(history.state?.listUrl ?? '/employees');
      return;
    }
    this.form.patchValue({
      username: employee.username,
      firstName: employee.firstName,
      lastName: employee.lastName,
      email: employee.email,
      birthDate: parseIsoDate(employee.birthDate),
      basicSalary: employee.basicSalary,
      status: employee.status,
      group: employee.group,
      description: employee.description,
    });
  }

  protected onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.snackBarService.warning('Form Belum Lengkap', 'Silahkan Periksa kembali.');
      return;
    }

    const value = this.form.getRawValue();
    const data = {
      username: value.username,
      firstName: value.firstName,
      lastName: value.lastName,
      email: value.email,
      birthDate: formatDate(value.birthDate!, 'yyyy-MM-dd', 'en-US'),
      basicSalary: Number(value.basicSalary),
      status: value.status as EmployeeStatus,
      group: value.group,
      description: value.description,
    };

    const saved = this.employeeId
      ? this.employeeService.updateEmployee(this.employeeId, data)
      : this.employeeService.addEmployee(data);

    if (!saved) {
      this.snackBarService.error('Gagal', 'Username sudah dipakai');
      return;
    }

    this.snackBarService.success(
      'Berhasil',
      this.employeeId ? 'Data karyawan berhasil diperbarui' : 'Karyawan baru berhasil ditambahkan',
    );
    this.router.navigateByUrl(history.state?.listUrl ?? '/employees');
  }

  protected onCancel() {
    this.router.navigateByUrl(history.state?.listUrl ?? '/employees');
  }
}
