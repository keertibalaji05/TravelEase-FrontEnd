import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ServiceRequest } from '../models';

@Injectable({ providedIn: 'root' })
export class GuestService {
  private BASE = '/requests';
  constructor(private http: HttpClient) {}

  create(r: ServiceRequest): Observable<ServiceRequest> { return this.http.post<ServiceRequest>(`${this.BASE}/create`, r); }
  getAll(): Observable<ServiceRequest[]> { return this.http.get<ServiceRequest[]>(`${this.BASE}/all`).pipe(catchError(() => of([]))); }
  getById(id: number): Observable<ServiceRequest> { return this.http.get<ServiceRequest>(`${this.BASE}/${id}`); }
  updateStatus(id: number, status: string): Observable<ServiceRequest> {
    return this.http.put<ServiceRequest>(`${this.BASE}/${id}/status?status=${status}`, {});
  }
}
