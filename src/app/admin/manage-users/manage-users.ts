import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AuthService } from '../../core/services/auth';
import { User } from '../../core/models';

@Component({ selector: 'app-manage-users', templateUrl: './manage-users.html', styleUrls: ['./manage-users.scss'], standalone: false })
export class ManageUsersComponent implements OnInit {
  users: User[] = [];
  loading = true;
  error = '';
  search = '';

  get filtered(): User[] {
    if (!this.search.trim()) return this.users;
    const q = this.search.toLowerCase();
    return this.users.filter(u =>
      (u.name ?? '').toLowerCase().includes(q) ||
      (u.email ?? '').toLowerCase().includes(q) ||
      (u.role ?? '').toLowerCase().includes(q)
    );
  }

  constructor(private auth: AuthService, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.error = '';
    this.auth.getAllUsers().subscribe({
      next: u => {
        this.users = u;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.loading = false;
        this.error = err.status === 403
          ? 'Access denied. Admin privileges required. Please restart the identity service.'
          : 'Failed to load users.';
        this.cdr.detectChanges();
      }
    });
  }

  getInitials(u: User): string {
    const name = u.name ?? u.email ?? 'U';
    return name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2);
  }

  getRoleLabel(role: string | undefined): string {
    if (!role) return 'User';
    return role.replace('ROLE_', '');
  }
}
