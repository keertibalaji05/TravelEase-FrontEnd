import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { GuestService } from '../../core/services/guest';
import { ToastService } from '../../core/services/toast';
import { ServiceRequest } from '../../core/models';

@Component({ selector: 'app-manage-requests', templateUrl: './manage-requests.html', standalone: false })
export class ManageRequestsComponent implements OnInit {
  requests: ServiceRequest[] = []; loading = true;
  constructor(private svc: GuestService, private toast: ToastService, private cdr: ChangeDetectorRef) {}
  ngOnInit() {
    this.svc.getAll().subscribe({
      next: r => { this.requests = r; this.loading = false; this.cdr.detectChanges(); },
      error: () => { this.loading = false; this.cdr.detectChanges(); }
    });
  }
  updateStatus(id: number, status: string) {
    this.svc.updateStatus(id, status).subscribe({
      next: () => { this.toast.show('Status updated!', 'success'); this.svc.getAll().subscribe({ next: r => { this.requests = r; this.cdr.detectChanges(); }, error: () => {} }); },
      error: () => { this.toast.show('Failed', 'error'); }
    });
  }
}
