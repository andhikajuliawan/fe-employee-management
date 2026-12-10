import { Injectable } from '@angular/core';

const DEMO_USERNAME = 'admin';
const DEMO_PASSWORD = 'admin123';

@Injectable({ providedIn: 'root' })
export class AuthService {
  login(username: string, password: string): boolean {
    return username === DEMO_USERNAME && password === DEMO_PASSWORD;
  }
}
