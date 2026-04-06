import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth';
import { ToastService } from '../../core/services/toast';

@Component({ selector: 'app-login', templateUrl: './login.html', styleUrls: ['./login.scss'], standalone: false })
export class LoginComponent {
  form = { email: '', password: '' };
  loading = false;
  error = '';

  constructor(private auth: AuthService, private router: Router, private toast: ToastService) {}

  submit() {
    this.error = ''; this.loading = true;
    this.auth.login(this.form).subscribe({
      next: () => {
        this.loading = false;
        const displayName = this.auth.currentUser?.name || this.auth.currentUser?.email || 'User';
        this.toast.show(`Welcome back, ${displayName}!`, 'success');
        this.router.navigate([this.auth.isAdmin ? '/admin' : '/hotels']);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message ?? err.error ?? 'Invalid email or password';
      }
    });
  }
}
