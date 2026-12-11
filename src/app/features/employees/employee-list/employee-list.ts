import { Component, effect, inject, signal, ViewChild } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSelectModule } from '@angular/material/select';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Employee, EmployeeStatus } from '../employee.model';
import { EmployeeService } from '../employee.service';
import { CurrencyPipe } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { MatSort, MatSortHeader } from '@angular/material/sort';
import { ConfirmDialog } from '../../../shared/confirm-dialog/confirm-dialog';
import { SnackbarService } from '../../../shared/snackbar/snackbar.service';

@Component({
  imports: [
    CurrencyPipe,
    ReactiveFormsModule,
    RouterLink,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatPaginatorModule,
    MatSelectModule,
    MatTableModule,
    MatSortHeader,
    MatSort,
  ],
  selector: 'app-employee-list',
  styleUrl: './employee-list.scss',
  templateUrl: './employee-list.html',
})
export class EmployeeList {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly employeeService = inject(EmployeeService);
  private readonly snackBarService = inject(SnackbarService);
  private readonly dialog = inject(MatDialog);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly initialQuery = this.route.snapshot.queryParamMap;
  protected readonly showFilter = signal(false);
  protected readonly dataSource = new MatTableDataSource<Employee>();

  @ViewChild(MatPaginator) private paginator!: MatPaginator;
  @ViewChild(MatSort) private sort!: MatSort;

  protected readonly filterForm = this.formBuilder.group({
    name: this.initialQuery.get('name') ?? '',
    group: this.initialQuery.get('group') ?? '',
    status: this.initialQuery.get('status') ?? '',
  });

  protected readonly groups = this.employeeService.getEmployeeGroups();
  protected readonly statuses: EmployeeStatus[] = ['Active', 'Inactive'];
  protected readonly displayedColumns = [
    'username',
    'name',
    'email',
    'group',
    'status',
    'salary',
    'actions',
  ];
  protected readonly pageSizeOptions = [5, 10, 25, 50, 100];

  constructor() {
    this.dataSource.sortingDataAccessor = (employee, column) => {
      if (column === 'salary') return employee.basicSalary;
      if (column === 'name') return `${employee.firstName} ${employee.lastName}`;
      return employee[column as keyof Employee] ?? '';
    };

    this.dataSource.filterPredicate = (employee, filter) => {
      const { name, group, status } = JSON.parse(filter);
      const matchName =
        !name ||
        `${employee.firstName} ${employee.lastName} ${employee.username}`
          .toLowerCase()
          .includes(name);
      return (
        matchName && (!group || employee.group === group) && (!status || employee.status === status)
      );
    };

    effect(() => {
      this.dataSource.data = this.employeeService.employees();
    });
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
    this.applyFilters();

    const size = Number(this.initialQuery.get('size') ?? 10);
    if (size > 0) {
      this.paginator.pageSize = size;
    }

    const page = Number(this.initialQuery.get('page') ?? 1);
    if (Number.isInteger(page) && page > 1) {
      this.paginator.pageIndex = page - 1;
    }
    this.dataSource.paginator = this.paginator;

    const active = this.initialQuery.get('sort');
    const direction = this.initialQuery.get('direction') as 'asc' | 'desc';
    if (active && (direction === 'asc' || direction === 'desc')) {
      this.sort.active = active;
      this.sort.direction = direction;
      this.sort.sortChange.emit({ active, direction });
    }
  }

  protected onSearch() {
    this.applyFilters();
    this.dataSource.paginator?.firstPage();
    this.updateQueryParams();
  }

  protected onPageChange() {
    this.updateQueryParams();
  }

  protected onSortChange() {
    this.updateQueryParams();
  }

  protected updateQueryParams() {
    const paginator = this.dataSource.paginator;
    const sort = this.dataSource.sort;
    const { name, group, status } = this.filterForm.getRawValue();

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        name: name || null,
        group: group || null,
        status: status || null,
        page: this.paginator?.pageIndex ? this.paginator.pageIndex + 1 : null,
        size: paginator && paginator.pageSize !== 10 ? paginator.pageSize : null,
        sort: sort?.active || null,
        direction: sort?.direction || null,
      },
      replaceUrl: true,
    });
  }

  private applyFilters() {
    const { name, group, status } = this.filterForm.getRawValue();
    this.dataSource.filter = JSON.stringify({
      name: name.trim().toLowerCase(),
      group,
      status,
    });
  }

  protected openDetail(id: string) {
    this.router.navigate(['/employee', id], {
      state: { listUrl: this.router.url },
    });
  }

  protected onEdit(id: string) {
    this.router.navigate(['/employee', id, 'edit'], {
      state: { listUrl: this.router.url },
    });
  }

  protected onDelete(employee: Employee) {
    this.dialog
      .open(ConfirmDialog, {
        width: '360px',
        data: {
          title: 'Hapus Karyawan',
          message: `Yakin ingin menghapus ${employee.firstName} ${employee.lastName}? Tindakan ini tidak bisa dibatalkan.`,
          confirmLabel: 'Hapus',
        },
      })
      .afterClosed()
      .subscribe((confirmed) => {
        if (!confirmed) {
          return;
        }

        this.employeeService.deleteEmployee(employee.id);
        this.snackBarService.success('Berhasil', 'Karyawan berhasil dihapus');
      });
  }
}
