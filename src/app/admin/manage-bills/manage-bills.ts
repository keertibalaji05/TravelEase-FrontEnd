import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { BillingService } from '../../core/services/billing';
import { ToastService } from '../../core/services/toast';
import { Bill } from '../../core/models';

@Component({ selector: 'app-manage-bills', templateUrl: './manage-bills.html', standalone: false })
export class ManageBillsComponent implements OnInit {
  bills: Bill[] = []; loading = true; showModal = false; saving = false;
  form: Bill = { reservationId: 0, userId: 0, amount: 0, status: 'PENDING' };
  updatingId: number | null = null;

  constructor(private svc: BillingService, private toast: ToastService, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.svc.getAll().subscribe({
      next: b => { this.bills = b; this.loading = false; this.cdr.detectChanges(); },
      error: () => { this.loading = false; this.cdr.detectChanges(); }
    });
  }

  save() {
    this.saving = true;
    this.svc.generate({ ...this.form, billDate: new Date().toISOString().split('T')[0] }).subscribe({
      next: () => { this.saving = false; this.showModal = false; this.toast.show('Bill generated!', 'success'); this.load(); },
      error: () => { this.saving = false; this.toast.show('Failed to generate bill', 'error'); this.cdr.detectChanges(); }
    });
  }

  updateStatus(id: number, status: string) {
    this.updatingId = id;
    this.svc.updateStatus(id, status).subscribe({
      next: (updated) => {
        // Update the bill in the local list directly
        const idx = this.bills.findIndex(b => b.billId === id);
        if (idx !== -1) { this.bills[idx] = updated; }
        this.updatingId = null;
        this.toast.show(`Bill marked as ${status}`, 'success');
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.updatingId = null;
        const msg = err.status === 404 ? 'Bill not found' : 'Failed to update status';
        this.toast.show(msg, 'error');
        this.cdr.detectChanges();
      }
    });
  }

  formatINR(amount: number): string {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
  }
}
