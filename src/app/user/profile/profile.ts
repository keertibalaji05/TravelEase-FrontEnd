import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AuthService } from '../../core/services/auth';
import { ThemeService } from '../../core/services/theme';
import { ReservationService } from '../../core/services/reservation';
import { BillingService } from '../../core/services/billing';

@Component({ selector: 'app-profile', templateUrl: './profile.html', styleUrls: ['./profile.scss'], standalone: false })
export class ProfileComponent implements OnInit {
  totalBookings = 0;
  totalBills = 0;

  constructor(
    public auth: AuthService,
    public theme: ThemeService,
    private reservationSvc: ReservationService,
    private billingSvc: BillingService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const uid = this.auth.currentUser?.userId;
    if (this.auth.isAdmin) {
      this.reservationSvc.getAll().subscribe({
        next: r => { this.totalBookings = r.length; this.cdr.detectChanges(); }, error: () => {}
      });
      this.billingSvc.getAll().subscribe({
        next: b => { this.totalBills = b.length; this.cdr.detectChanges(); }, error: () => {}
      });
    } else if (uid) {
      this.reservationSvc.getByUser(uid).subscribe({
        next: r => { this.totalBookings = r.length; this.cdr.detectChanges(); }, error: () => {}
      });
      this.billingSvc.getByUser(uid).subscribe({
        next: b => { this.totalBills = b.length; this.cdr.detectChanges(); }, error: () => {}
      });
    }
  }

  get initials(): string {
    const name = this.auth.currentUser?.name ?? '';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U';
  }


}
