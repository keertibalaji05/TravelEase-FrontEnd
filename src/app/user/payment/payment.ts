import { ChangeDetectorRef, Component, NgZone, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BillingService } from '../../core/services/billing';
import { AuthService } from '../../core/services/auth';
import { ToastService } from '../../core/services/toast';
import { RatingService } from '../../core/services/rating';
import { Bill } from '../../core/models';

@Component({ selector: 'app-payment', templateUrl: './payment.html', styleUrls: ['./payment.scss'], standalone: false })
export class PaymentComponent implements OnInit {
  bill: Partial<Bill> = {};
  paymentMethod = 'card';
  cardForm = { number: '', expiry: '', cvv: '', name: '' };
  upiId = '';
  processing = false; paid = false;
  confirmedBill: Bill | null = null;
  reservationId = 0; amount = 0; roomId = 0;

  showRating = false; ratingStars = 0; ratingComment = ''; ratingSubmitted = false;
  confirmationId = '';

  constructor(
    private route: ActivatedRoute,
    private billing: BillingService,
    public auth: AuthService,
    private toast: ToastService,
    private ratingService: RatingService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit() {
    const p = this.route.snapshot.queryParamMap;
    this.reservationId = +(p.get('reservationId') ?? 0);
    this.amount        = +(p.get('amount') ?? 0);
    this.roomId        = +(p.get('roomId') ?? 0);
    this.bill = {
      reservationId: this.reservationId,
      userId: +(p.get('userId') ?? this.auth.currentUser?.userId ?? 0),
      amount: this.amount,
      status: 'PAID',                                    // Generate directly as PAID
      billDate: new Date().toISOString().split('T')[0]
    };
    this.confirmationId = 'TE' + Date.now().toString().slice(-8).toUpperCase();
  }

  pay() {
    this.processing = true;
    this.cdr.detectChanges();

    // Single call — generate bill with PAID status directly
    this.billing.generate(this.bill as Bill).subscribe({
      next: (b) => {
        this.zone.run(() => {
          this.processing = false;
          this.paid = true;
          this.confirmedBill = b;
          this.toast.show('Payment successful! Booking confirmed.', 'success');
          this.cdr.detectChanges();
        });
      },
      error: (err) => {
        this.zone.run(() => {
          this.processing = false;
          this.toast.show('Payment failed. Please try again.', 'error');
          this.cdr.detectChanges();
        });
      }
    });
  }

  setRating(stars: number) { this.ratingStars = stars; }

  submitRating() {
    if (!this.ratingStars) { this.toast.show('Please select a star rating', 'error'); return; }
    this.ratingService.addRating({
      roomId: this.roomId,
      userId: this.auth.currentUser?.userId!,
      userName: this.auth.currentUser?.name || this.auth.currentUser?.email || 'Guest',
      stars: this.ratingStars,
      comment: this.ratingComment
    });
    this.ratingSubmitted = true;
    this.toast.show('Thank you for your rating!', 'success');
    this.cdr.detectChanges();
  }

  formatINR(amount: number): string {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
  }
}
