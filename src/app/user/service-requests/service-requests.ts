import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { GuestService } from '../../core/services/guest';
import { AuthService } from '../../core/services/auth';
import { ToastService } from '../../core/services/toast';
import { ServiceRequest } from '../../core/models';

@Component({ selector: 'app-service-requests', templateUrl: './service-requests.html', styleUrls: ['./service-requests.scss'], standalone: false })
export class ServiceRequestsComponent implements OnInit {
  requests: ServiceRequest[] = [];
  loading = true; showModal = false; saving = false;
  form = { requestType: 'Housekeeping', description: '' };
  types = ['Housekeeping', 'Food', 'Laundry', 'Concierge', 'Maintenance', 'Other'];

  constructor(
    private svc: GuestService,
    private auth: AuthService,
    private toast: ToastService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() { this.load(); }

  load() {
    const uid = this.auth.currentUser?.userId;
    if (!uid) { this.loading = false; return; }
    this.svc.getAll().subscribe({
      next: r => {
        // Filter by current user's requests
        this.requests = r.filter(req => req.userId === uid);
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => { this.loading = false; this.cdr.detectChanges(); }
    });
  }

  openModal() {
    this.form = { requestType: 'Housekeeping', description: '' };
    this.showModal = true;
  }

  submit() {
    const uid = this.auth.currentUser?.userId;
    if (!uid) { this.toast.show('Please login first', 'error'); return; }
    if (!this.form.description.trim()) { this.toast.show('Please enter a description', 'error'); return; }

    this.saving = true;
    const payload: ServiceRequest = {
      userId: uid,
      requestType: this.form.requestType,
      description: this.form.description,
      status: 'PENDING'
    };

    this.svc.create(payload).subscribe({
      next: (r) => {
        this.saving = false;
        this.showModal = false;
        this.requests = [r, ...this.requests];
        this.toast.show('Service request submitted!', 'success');
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.saving = false;
        this.toast.show(err.error?.message ?? 'Failed to submit request', 'error');
        this.cdr.detectChanges();
      }
    });
  }
}
