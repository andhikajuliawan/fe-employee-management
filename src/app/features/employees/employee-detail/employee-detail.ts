import { Component, inject } from '@angular/core';
import { EmployeeService } from '../employee.service';
import { ActivatedRoute, Router } from '@angular/router';
import { SnackbarService } from '../../../shared/snackbar/snackbar.service';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { CurrencyPipe, DatePipe } from '@angular/common';

@Component({
  imports: [MatButtonModule, MatChipsModule, CurrencyPipe, DatePipe],
  selector: 'app-employee-detail',
  styleUrl: './employee-detail.scss',
  templateUrl: './employee-detail.html',
})
export class EmployeeDetail {
  private readonly employeeService = inject(EmployeeService);
  private readonly snackBarService = inject(SnackbarService);

  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected readonly employee = this.employeeService.getEmployeeById(
    this.route.snapshot.paramMap.get('id') ?? '',
  );

  constructor() {
    if (!this.employee) {
      this.snackBarService.error('Gagal', 'Data Karyawan tidak ditemukan');
      this.router.navigateByUrl(history.state?.listUrl ?? '/employees');
    }
  }

  protected backToList(): void {
    this.router.navigateByUrl(history.state?.listUrl ?? '/employees');
  }
}
