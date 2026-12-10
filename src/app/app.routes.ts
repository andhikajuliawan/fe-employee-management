import { Routes } from '@angular/router';
import { authGuard } from './features/auth/auth.guard';
import { Layout } from './layout/layout';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then((m) => m.Login),
  },
  {
    path: '',
    component: Layout,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'employees' },
      {
        path: 'employees',
        loadComponent: () =>
          import('./features/employees/employee-list/employee-list').then((m) => m.EmployeeList),
      },
      {
        path: 'employee/add',
        loadComponent: () =>
          import('./features/employees/employee-form/employee-form').then((m) => m.EmployeeForm),
      },
      {
        path: 'employee/:id/edit',
        loadComponent: () =>
          import('./features/employees/employee-form/employee-form').then((m) => m.EmployeeForm),
      },
      {
        path: 'employee/:id',
        loadComponent: () =>
          import('./features/employees/employee-detail/employee-detail').then(
            (m) => m.EmployeeDetail,
          ),
      },
    ],
  },

  { path: '**', redirectTo: '' },
];
