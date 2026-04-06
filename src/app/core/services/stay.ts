import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Stay } from '../models';

@Injectable({ providedIn: 'root' })
export class StayService {
  private BASE = '/stays';
  constructor(private http: HttpClient) {}

  add(s: Stay): Observable<Stay> { return this.http.post<Stay>(`${this.BASE}/add`, s); }
  getAll(): Observable<Stay[]> { return this.http.get<Stay[]>(`${this.BASE}/all`).pipe(catchError(() => of([]))); }
  getById(id: number): Observable<Stay> { return this.http.get<Stay>(`${this.BASE}/${id}`); }
  updateStatus(id: number, status: string): Observable<Stay> {
    return this.http.put<Stay>(`${this.BASE}/${id}/status?status=${status}`, {});
  }
}
