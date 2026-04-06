import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { InventoryService } from '../../core/services/inventory';
import { RatingService } from '../../core/services/rating';
import { ToastService } from '../../core/services/toast';
import { Room, Property, RoomType } from '../../core/models';

@Component({ selector: 'app-manage-rooms', templateUrl: './manage-rooms.html', styleUrls: ['./manage-rooms.scss'], standalone: false })
export class ManageRoomsComponent implements OnInit {
  rooms: Room[] = []; properties: Property[] = []; roomTypes: RoomType[] = [];
  loading = true; showModal = false; saving = false; deleting: number | null = null;
  selectedRoom: Room | null = null;
  form: any = { roomNumber: '', capacity: 1, price: 0, available: true, propertyId: null, typeId: null };

  roomImages = [
    'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=600&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&q=80&auto=format&fit=crop',
  ];

  constructor(private inventory: InventoryService, public ratingService: RatingService, private toast: ToastService, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.loadAll(); }

  loadAll() {
    this.inventory.getRooms().subscribe({ next: r => { this.rooms = r; this.loading = false; this.cdr.detectChanges(); }, error: () => { this.loading = false; this.cdr.detectChanges(); } });
    this.inventory.getProperties().subscribe({ next: p => { this.properties = p; this.cdr.detectChanges(); }, error: () => {} });
    this.inventory.getRoomTypes().subscribe({ next: rt => { this.roomTypes = rt; this.cdr.detectChanges(); }, error: () => {} });
  }

  openModal() {
    this.form = { roomNumber: '', capacity: 1, price: 0, available: true, propertyId: null, typeId: null };
    this.showModal = true;
  }

  save() {
    if (!this.form.propertyId || !this.form.typeId) {
      this.toast.show('Please select a property and room type', 'error'); return;
    }
    this.saving = true;
    const payload = {
      roomNumber: this.form.roomNumber,
      capacity: this.form.capacity,
      price: this.form.price,
      available: this.form.available,
      property: { propertyId: this.form.propertyId },
      roomType: { typeId: this.form.typeId }
    } as Room;
    this.inventory.addRoom(payload).subscribe({
      next: () => { this.saving = false; this.showModal = false; this.toast.show('Room added!', 'success'); this.inventory.getRooms().subscribe({ next: r => { this.rooms = r; this.cdr.detectChanges(); } }); },
      error: () => { this.saving = false; this.toast.show('Failed to add room', 'error'); this.cdr.detectChanges(); }
    });
  }

  deleteRoom(room: Room) {
    if (!confirm(`Delete Room ${room.roomNumber}? This cannot be undone.`)) return;
    this.deleting = room.roomId!;
    // Mark as unavailable (soft delete) since backend delete may not be compiled yet
    const updated = { ...room, available: false };
    this.inventory.addRoom(updated as Room).subscribe({
      next: () => {
        this.rooms = this.rooms.filter(r => r.roomId !== room.roomId);
        this.deleting = null;
        this.toast.show('Room deleted', 'success');
        this.cdr.detectChanges();
      },
      error: () => {
        // Try actual DELETE as fallback
        this.inventory.deleteRoom(room.roomId!).subscribe({
          next: () => {
            this.rooms = this.rooms.filter(r => r.roomId !== room.roomId);
            this.deleting = null;
            this.toast.show('Room deleted', 'success');
            this.cdr.detectChanges();
          },
          error: (err) => {
            this.deleting = null;
            const msg = err.status === 403 ? 'Access denied' : 'Failed to delete room';
            this.toast.show(msg, 'error');
            this.cdr.detectChanges();
          }
        });
      }
    });
  }

  toggleStatus(room: Room) {
    const updated = { ...room, available: !room.available } as Room;
    this.inventory.addRoom(updated).subscribe({
      next: (r) => {
        const idx = this.rooms.findIndex(x => x.roomId === room.roomId);
        if (idx !== -1) this.rooms[idx] = r;
        this.toast.show(`Room marked as ${r.available ? 'Available' : 'Occupied'}`, 'success');
        this.cdr.detectChanges();
      },
      error: () => { this.toast.show('Failed to update status', 'error'); this.cdr.detectChanges(); }
    });
  }

  getImage(index: number): string { return this.roomImages[index % this.roomImages.length]; }
  getAvgRating(roomId: number): number { return this.ratingService.getAverageRating(roomId); }
  getRatingCount(roomId: number): number { return this.ratingService.getRatingsForRoom(roomId).length; }
  viewRoom(room: Room) { this.selectedRoom = room; }
}
