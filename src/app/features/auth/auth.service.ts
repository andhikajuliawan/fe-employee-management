import { Injectable, signal } from '@angular/core';
import { deleteCookie, getCookie, setCookie } from '../../shared/utils/cookie';

const DEMO_USERNAME = 'admin';
const DEMO_PASSWORD = 'admin123';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly loggedIn = signal(getCookie('isLoggedIn') === 'true');
  readonly isLoggedIn = this.loggedIn.asReadonly();

  login(username: string, password: string): boolean {
    const result = username === DEMO_USERNAME && password === DEMO_PASSWORD;
    if (result) {
      setCookie('isLoggedIn', 'true');
    } else {
      deleteCookie('isLoggedIn');
    }
    this.loggedIn.set(result);
    return result;
  }

  logout(): void {
    deleteCookie('isLoggedIn');
    this.loggedIn.set(false);
  }
}
