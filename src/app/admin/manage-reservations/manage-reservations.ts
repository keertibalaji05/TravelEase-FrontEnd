import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ReservationService } from '../../core/services/reservation';
import { Reservation } from '../../core/models';

@Component({ selector: 'app-manage-reservations', templateUrl: './manage-reservations.html', standalone: false })
export class ManageReservationsComponent implements OnInit {
  reservations: Reservation[] = []; loading = true;
  constructor(private svc: ReservationService, private cdr: ChangeDetectorRef) {}
  ngOnInit() {
    this.svc.getAll().subscribe({
      next: r => { this.reservations = r; this.loading = false; this.cdr.detectChanges(); },
      error: () => { this.loading = false; this.cdr.detectChanges(); }
    });
  }
}
