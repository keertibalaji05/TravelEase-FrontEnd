import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { StayService } from '../../core/services/stay';
import { ToastService } from '../../core/services/toast';
import { Stay } from '../../core/models';

@Component({ selector: 'app-manage-stays', templateUrl: './manage-stays.html', standalone: false })
export class ManageStaysComponent implements OnInit {
  stays: Stay[] = []; loading = true; showModal = false; saving = false;
  form: Stay = { reservationId: 0, userId: 0, checkInDate: '', checkOutDate: '', status: 'ONGOING' };

  constructor(private svc: StayService, private toast: ToastService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.svc.getAll().subscribe({
      next: s => { this.stays = s; this.loading = false; this.cdr.detectChanges(); },
      error: () => { this.loading = false; this.cdr.detectChanges(); }
    });
  }

  openModal() {
    this.form = { reservationId: 0, userId: 0, checkInDate: '', checkOutDate: '', status: 'ONGOING' };
    this.showModal = true;
  }

  save() {
    this.saving = true;
    this.svc.add(this.form).subscribe({
      next: () => {
        this.saving = false; this.showModal = false;
        this.toast.show('Stay added!', 'success');
        this.svc.getAll().subscribe({ next: s => { this.stays = s; this.cdr.detectChanges(); }, error: () => {} });
      },
      error: () => { this.saving = false; this.toast.show('Failed', 'error'); this.cdr.detectChanges(); }
    });
  }

  updateStatus(id: number, status: string) {
    this.svc.updateStatus(id, status).subscribe({
      next: () => { this.toast.show('Status updated!', 'success'); this.svc.getAll().subscribe({ next: s => { this.stays = s; this.cdr.detectChanges(); }, error: () => {} }); },
      error: () => { this.toast.show('Failed to update', 'error'); }
    });
  }
}
