import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { BillingService } from '../../core/services/billing';
import { AuthService } from '../../core/services/auth';
import { Bill } from '../../core/models';

@Component({ selector: 'app-my-bills', templateUrl: './my-bills.html', styleUrls: ['./my-bills.scss'], standalone: false })
export class MyBillsComponent implements OnInit {
  bills: Bill[] = []; loading = true; selectedBill: Bill | null = null;

  constructor(private svc: BillingService, private auth: AuthService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    const uid = this.auth.currentUser?.userId;
    if (uid) {
      this.svc.getByUser(uid).subscribe({
        next: b => { this.bills = b; this.loading = false; this.cdr.detectChanges(); },
        error: () => { this.loading = false; this.cdr.detectChanges(); }
      });
    } else {
      this.loading = false;
    }
  }

  get totalPaid() { return this.bills.filter(b => b.status === 'PAID').reduce((s, b) => s + (b.amount ?? 0), 0); }
  get totalPending() { return this.bills.filter(b => b.status === 'PENDING').reduce((s, b) => s + (b.amount ?? 0), 0); }

  formatINR(amount: number): string {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
  }
}
