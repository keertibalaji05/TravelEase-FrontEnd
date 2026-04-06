import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { InventoryService } from '../../core/services/inventory';
import { RatingService } from '../../core/services/rating';
import { AuthService } from '../../core/services/auth';
import { Room, Rating } from '../../core/models';

@Component({ selector: 'app-rooms', templateUrl: './rooms.html', styleUrls: ['./rooms.scss'], standalone: false })
export class RoomsComponent implements OnInit {
  rooms: Room[] = []; filtered: Room[] = [];
  search = ''; filterAvailable = false; loading = true;
  selectedRoom: Room | null = null;
  roomRatings: Rating[] = [];
  newRating = { stars: 0, comment: '' };
  ratingSubmitted = false;

  images = [
    'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=600&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&q=80&auto=format&fit=crop',
  ];

  constructor(
    private inventory: InventoryService,
    public ratingService: RatingService,
    public auth: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.inventory.getRooms().subscribe({
      next: r => { this.rooms = r; this.applyFilter(); this.loading = false; this.cdr.detectChanges(); },
      error: () => { this.loading = false; this.cdr.detectChanges(); }
    });
  }

  applyFilter() {
    let list = this.rooms;
    if (this.filterAvailable) list = list.filter(r => r.available);
    if (this.search) {
      const q = this.search.toLowerCase();
      list = list.filter(r =>
        r.roomNumber.toLowerCase().includes(q) ||
        r.roomType?.typeName?.toLowerCase().includes(q) ||
        r.property?.name?.toLowerCase().includes(q)
      );
    }
    this.filtered = list;
    this.cdr.detectChanges();
  }

  getImage(index: number): string { return this.images[index % this.images.length]; }
  getAvg(roomId: number): number { return this.ratingService.getAverageRating(roomId); }
  getCount(roomId: number): number { return this.ratingService.getRatingsForRoom(roomId).length; }

  openRoom(room: Room, index: number) {
    this.selectedRoom = room;
    this.roomRatings = this.ratingService.getRatingsForRoom(room.roomId!);
    this.newRating = { stars: 0, comment: '' };
    this.ratingSubmitted = this.auth.isLoggedIn ? this.ratingService.hasRated(room.roomId!, this.auth.currentUser?.userId!) : false;
    this.cdr.detectChanges();
  }

  setRating(s: number) { this.newRating.stars = s; }

  submitRating() {
    if (!this.newRating.stars || !this.auth.currentUser?.userId) return;
    this.ratingService.addRating({
      roomId: this.selectedRoom!.roomId!,
      userId: this.auth.currentUser.userId,
      userName: this.auth.currentUser.name || this.auth.currentUser.email || 'Guest',
      stars: this.newRating.stars,
      comment: this.newRating.comment
    });
    this.ratingSubmitted = true;
    this.roomRatings = this.ratingService.getRatingsForRoom(this.selectedRoom!.roomId!);
    this.cdr.detectChanges();
  }

  formatINR(amount: number): string {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
  }
}
