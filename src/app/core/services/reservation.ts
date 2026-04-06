import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Reservation } from '../models';

@Injectable({ providedIn: 'root' })
export class ReservationService {
  private BASE = '/reservations';
  constructor(private http: HttpClient) {}

  book(r: Reservation): Observable<Reservation> { return this.http.post<Reservation>(`${this.BASE}/book`, r); }
  getAll(): Observable<Reservation[]> { return this.http.get<Reservation[]>(`${this.BASE}/all`).pipe(catchError(() => of([]))); }
  getByUser(uid: number): Observable<Reservation[]> { return this.http.get<Reservation[]>(`${this.BASE}/user/${uid}`).pipe(catchError(() => of([]))); }
  getById(id: number): Observable<Reservation> { return this.http.get<Reservation>(`${this.BASE}/${id}`); }
}
