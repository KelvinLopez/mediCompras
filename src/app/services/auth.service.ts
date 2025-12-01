// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { environment } from '../../environments/environment';

const AUTH_KEY = 'medi-compras-auth';
const USER_KEY = 'medi-compras-user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private loggedInSubject = new BehaviorSubject<boolean>(
    this.isStoredLoggedIn()
  );
  loggedIn$ = this.loggedInSubject.asObservable();

  private isStoredLoggedIn(): boolean {
    return localStorage.getItem(AUTH_KEY) === 'true';
  }

  login(username: string, password: string): boolean {
    const user = environment.authUsers.find(
      (u) => u.username === username && u.password === password
    );

    if (user) {
      localStorage.setItem(AUTH_KEY, 'true');
      localStorage.setItem(USER_KEY, user.username);
      this.loggedInSubject.next(true);
      return true;
    }

    this.logout();
    return false;
  }

  logout() {
    localStorage.removeItem(AUTH_KEY);
    localStorage.removeItem(USER_KEY);
    this.loggedInSubject.next(false);
  }

  get isLoggedIn(): boolean {
    return this.isStoredLoggedIn();
  }

  get currentUser(): string | null {
    return localStorage.getItem(USER_KEY);
  }
}
