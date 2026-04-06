import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Bill } from '../models';

@Injectable({ providedIn: 'root' })
export class BillingService {
  private BASE = '/bills';
  constructor(private http: HttpClient) {}

  generate(b: Bill): Observable<Bill> { return this.http.post<Bill>(`${this.BASE}/generate`, b); }
  getAll(): Observable<Bill[]> { return this.http.get<Bill[]>(`${this.BASE}/all`).pipe(catchError(() => of([]))); }
  getByUser(uid: number): Observable<Bill[]> { return this.http.get<Bill[]>(`${this.BASE}/user/${uid}`).pipe(catchError(() => of([]))); }
  getById(id: number): Observable<Bill> { return this.http.get<Bill>(`${this.BASE}/${id}`); }
  updateStatus(id: number, status: string): Observable<Bill> {
    return this.http.post<Bill>(`${this.BASE}/update-status?id=${id}&status=${status}`, {});
  }
}
