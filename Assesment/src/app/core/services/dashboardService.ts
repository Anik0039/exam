import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DashboardSummary } from '../../models/dashboard-summary';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private url = 'https://765ac5e9-a27d-4c3e-9426-e2e6ff8f3803.mock.pstmn.io/dashboard/summary';

  constructor(private http: HttpClient) {}

  getSummary(): Observable<DashboardSummary> {
    return this.http.get<DashboardSummary>(this.url);
  }
}
