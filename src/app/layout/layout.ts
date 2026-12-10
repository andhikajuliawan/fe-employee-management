import { Component, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../features/auth/auth.service';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatIconModule],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
})
export class Layout {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly mobileQuery = window.matchMedia('(max-width: 768px)');
  protected collapsed = signal(this.mobileQuery.matches);

  protected toggle() {
    this.collapsed.update((val) => !val);
  }

  protected closeOnMobile() {
    if (this.mobileQuery.matches) {
      this.collapsed.set(true);
    }
  }

  protected logout() {
    this.authService.logout();
    this.router.navigateByUrl('/login');
  }
}
