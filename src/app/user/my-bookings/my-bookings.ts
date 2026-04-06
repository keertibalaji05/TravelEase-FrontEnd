import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ReservationService } from '../../core/services/reservation';
import { InventoryService } from '../../core/services/inventory';
import { AuthService } from '../../core/services/auth';
import { Reservation, Room } from '../../core/models';

@Component({ selector: 'app-my-bookings', templateUrl: './my-bookings.html', styleUrls: ['./my-bookings.scss'], standalone: false })
export class MyBookingsComponent implements OnInit {
  reservations: Reservation[] = [];
  rooms: Map<number, Room> = new Map();
  loading = true;
  error = '';

  constructor(
    private svc: ReservationService,
    private inventory: InventoryService,
    private auth: AuthService,
    private cdr: ChangeDetectorRef,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    const uid = this.auth.currentUser?.userId;
    if (!uid) { this.loading = false; this.error = 'Not logged in'; return; }

    // Load rooms first to build a lookup map, then load reservations
    this.inventory.getRooms().subscribe({
      next: roomList => {
        roomList.forEach(r => { if (r.roomId) this.rooms.set(r.roomId, r); });
        this.loadReservations(uid);
      },
      error: () => this.loadReservations(uid)
    });
  }

  private loadReservations(uid: number) {
    this.svc.getByUser(uid).subscribe({
      next: r => {
        this.reservations = r;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.loading = false;
        this.error = 'Failed to load bookings. Please try again.';
        this.cdr.detectChanges();
      }
    });
  }

  getRoom(roomId: number): Room | undefined { return this.rooms.get(roomId); }

  getNights(r: Reservation): number {
    if (!r.checkInDate || !r.checkOutDate) return 0;
    return Math.max(0, (new Date(r.checkOutDate).getTime() - new Date(r.checkInDate).getTime()) / 86400000);
  }

  getTotal(r: Reservation): string {
    const room = this.getRoom(r.roomId);
    const total = this.getNights(r) * (room?.price ?? 0);
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(total);
  }

  formatINR(amount: number): string {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
  }
}
