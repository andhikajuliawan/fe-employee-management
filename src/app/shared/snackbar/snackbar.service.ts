import { Injectable, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Snackbar } from './snackbar';

const DEFAULT_TIME = 3000;

@Injectable({ providedIn: 'root' })
export class SnackbarService {
  private readonly snackBar = inject(MatSnackBar);

  success(title: string, description: string, time: number = DEFAULT_TIME): void {
    this.show(title, description, time, 'snackbar-success');
  }

  warning(title: string, description: string, time: number = DEFAULT_TIME): void {
    this.show(title, description, time, 'snackbar-warning');
  }

  error(title: string, description: string, time: number = DEFAULT_TIME): void {
    this.show(title, description, time, 'snackbar-error');
  }

  private show(title: string, description: string, time: number, panelClass: string): void {
    this.snackBar.openFromComponent(Snackbar, {
      data: { title, description },
      duration: time,
      panelClass,
    });
  }
}
