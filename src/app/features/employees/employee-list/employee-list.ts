import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSelectModule } from '@angular/material/select';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EmployeeStatus } from '../employee.model';
import { EmployeeService } from '../employee.service';

@Component({
  imports: [
    RouterLink,
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatPaginatorModule,
    MatSelectModule,
    MatSortModule,
    MatTableModule,
  ],
  selector: 'app-employee-list',
  styleUrl: './employee-list.scss',
  templateUrl: './employee-list.html',
})
export class EmployeeList {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly employeeService = inject(EmployeeService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected readonly showFilter = signal(true);

  protected readonly filterForm = this.formBuilder.group({
    name: '',
    group: '',
    status: '',
  });

  protected readonly groups = this.employeeService.getEmployeeGroups();
  protected readonly statuses: EmployeeStatus[] = ['Active', 'Inactive'];

  protected onSearch() {
    const { name, group, status } = this.filterForm.getRawValue();
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        name: name || null,
        group: group || null,
        status: status || null,
      },
      replaceUrl: true,
    });
  }
}
