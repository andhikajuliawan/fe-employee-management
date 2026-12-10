import { Component, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatIconModule],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
})
export class Layout {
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
}
