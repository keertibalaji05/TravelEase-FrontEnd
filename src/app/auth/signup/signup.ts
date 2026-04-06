import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth';
import { ToastService } from '../../core/services/toast';

@Component({ selector: 'app-signup', templateUrl: './signup.html', styleUrls: ['./signup.scss'], standalone: false })
export class SignupComponent {
  form = { name: '', email: '', password: '', confirmPassword: '', phone: '', role: 'ROLE_USER' };
  loading = false; error = '';

  constructor(private auth: AuthService, private router: Router, private toast: ToastService) {}

  submit() {
    if (this.form.password !== this.form.confirmPassword) { this.error = 'Passwords do not match'; return; }
    this.error = ''; this.loading = true;
    const { confirmPassword, ...payload } = this.form;
    this.auth.register(payload).subscribe({
      next: () => {
        this.loading = false;
        this.toast.show('Account created! Please sign in.', 'success');
        this.router.navigate(['/auth/login']);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message ?? err.error ?? 'Registration failed. Try again.';
      }
    });
  }
}
