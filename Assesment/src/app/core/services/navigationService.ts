import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';// import interface
import { NavigationItem } from '../../models/navigation-item';

@Injectable({ providedIn: 'root' })
export class NavigationService {
  private baseUrl = 'https://765ac5e9-a27d-4c3e-9426-e2e6ff8f3803.mock.pstmn.io/navigations';

  constructor(private http: HttpClient) {}

  getNavigation(role: 'admin' | 'manager'): Observable<NavigationItem[]> {
    return this.http.get<NavigationItem[]>(`${this.baseUrl}?scenario=${role}`);
  }
}
