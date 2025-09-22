import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService { // ✅ Renamed from Auth
  private readonly ROLE_KEY = 'userRole';
  router = inject(Router);

  loginAs(role: 'admin' | 'manager') {
    localStorage.setItem(this.ROLE_KEY, role);
    this.router.navigate(['/dashboard']);
  }

  getRole(): string | null {
    return localStorage.getItem(this.ROLE_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getRole();
  }

  logout(): void {
    localStorage.removeItem(this.ROLE_KEY);
    this.router.navigate(['/login']);
  }
  
}
