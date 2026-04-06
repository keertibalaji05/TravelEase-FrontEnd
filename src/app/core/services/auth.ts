import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of, tap } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { LoginRequest, LoginResponse, RegisterRequest, User } from '../models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly BASE = '/users';
  private userSubject = new BehaviorSubject<User | null>(this.loadUser());
  user$ = this.userSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {}

  private loadUser(): User | null {
    const u = localStorage.getItem('te_user');
    return u ? JSON.parse(u) : null;
  }

  get currentUser(): User | null { return this.userSubject.value; }
  get token(): string | null { return localStorage.getItem('te_token'); }
  get isLoggedIn(): boolean { return !!this.token; }
  get isAdmin(): boolean {
    const role = this.currentUser?.role ?? '';
    return role === 'ROLE_ADMIN' || role === 'ADMIN';
  }

  login(req: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.BASE}/login`, req).pipe(
      tap(res => {
        // Store email from the login request since backend doesn't return it
        const user: User = {
          userId: res.userId,
          name: res.name || req.email.split('@')[0], // fallback to email prefix if name is null
          email: req.email,
          role: res.role
        };
        localStorage.setItem('te_token', res.token);
        localStorage.setItem('te_user', JSON.stringify(user));
        this.userSubject.next(user);
      })
    );
  }

  register(req: RegisterRequest): Observable<any> {
    return this.http.post(`${this.BASE}/register`, req);
  }

  logout(): void {
    localStorage.removeItem('te_token');
    localStorage.removeItem('te_user');
    this.userSubject.next(null);
    this.router.navigate(['/auth/login']);
  }

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.BASE}/all`).pipe(catchError(() => of([])));
  }
}
