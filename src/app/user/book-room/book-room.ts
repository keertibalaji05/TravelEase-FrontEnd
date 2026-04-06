import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { InventoryService } from '../../core/services/inventory';
import { ReservationService } from '../../core/services/reservation';
import { AuthService } from '../../core/services/auth';
import { ToastService } from '../../core/services/toast';
import { Room } from '../../core/models';

@Component({ selector: 'app-book-room', templateUrl: './book-room.html', styleUrls: ['./book-room.scss'], standalone: false })
export class BookRoomComponent implements OnInit {
  rooms: Room[] = [];
  allRooms: Room[] = [];
  selectedRoom: Room | null = null;
  loading = true; saving = false;
  form = { roomId: 0, checkInDate: '', checkOutDate: '' };
  minDate = new Date().toISOString().split('T')[0];
  totalNights = 0; totalPrice = 0;

  constructor(
    private inventory: InventoryService,
    private reservation: ReservationService,
    private auth: AuthService,
    private toast: ToastService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.inventory.getRooms().subscribe({
      next: r => {
        this.allRooms = r;
        this.rooms = r.filter(rm => rm.available);
        this.loading = false;
        const roomId = this.route.snapshot.queryParamMap.get('roomId');
        if (roomId) { this.form.roomId = +roomId; this.onRoomChange(); }
        this.cdr.detectChanges();
      },
      error: () => { this.loading = false; this.cdr.detectChanges(); }
    });
  }

  onRoomChange() {
    this.selectedRoom = this.rooms.find(r => r.roomId === +this.form.roomId) ?? null;
    this.calcTotal();
    this.cdr.detectChanges();
  }

  calcTotal() {
    if (this.form.checkInDate && this.form.checkOutDate && this.selectedRoom) {
      const diff = (new Date(this.form.checkOutDate).getTime() - new Date(this.form.checkInDate).getTime()) / 86400000;
      this.totalNights = diff > 0 ? diff : 0;
      this.totalPrice = this.totalNights * (this.selectedRoom.price ?? 0);
    }
    this.cdr.detectChanges();
  }

  submit() {
    if (!this.auth.currentUser?.userId) { this.toast.show('Please login first', 'error'); return; }
    this.saving = true;
    this.reservation.book({
      userId: this.auth.currentUser.userId!,
      roomId: this.form.roomId,
      checkInDate: this.form.checkInDate,
      checkOutDate: this.form.checkOutDate
    }).subscribe({
      next: (res) => {
        this.saving = false;
        this.router.navigate(['/user/payment'], {
          queryParams: {
            reservationId: res.reservationId,
            amount: this.totalPrice,
            userId: this.auth.currentUser!.userId,
            roomId: this.form.roomId
          }
        });
      },
      error: (err) => {
        this.saving = false;
        this.toast.show(err.error?.message ?? 'Booking failed. Try again.', 'error');
        this.cdr.detectChanges();
      }
    });
  }

  formatINR(amount: number): string {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
  }
}
