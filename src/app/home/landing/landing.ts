import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { InventoryService } from '../../core/services/inventory';
import { Property, Room, RoomType } from '../../core/models';

@Component({ selector: 'app-landing', templateUrl: './landing.html', styleUrls: ['./landing.scss'], standalone: false })
export class LandingComponent implements OnInit {
  properties: Property[] = [];
  rooms: Room[] = [];
  roomTypes: RoomType[] = [];

  hotelImages = [
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=400&q=80&auto=format&fit=crop',
  ];

  roomImages = [
    'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=400&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=400&q=80&auto=format&fit=crop',
  ];

  features = [
    { icon: 'hotel',      title: 'Premium Hotels',    desc: 'Handpicked luxury properties across top destinations worldwide.' },
    { icon: 'bed',        title: 'Diverse Room Types', desc: 'From cozy singles to lavish suites — find your perfect stay.' },
    { icon: 'calendar',   title: 'Easy Booking',       desc: 'Book in seconds with our seamless reservation system.' },
    { icon: 'creditCard', title: 'Secure Payments',    desc: 'Multiple payment options with bank-grade security.' },
    { icon: 'bell',       title: 'Guest Services',     desc: 'Housekeeping, dining, laundry — all at your fingertips.' },
    { icon: 'chart',      title: 'Smart Dashboard',    desc: 'Admins get full control with real-time analytics.' },
  ];

  stats = [
    { value: '500+', label: 'Hotels' },
    { value: '10K+', label: 'Happy Guests' },
    { value: '50+',  label: 'Destinations' },
    { value: '24/7', label: 'Support' },
  ];

  constructor(private inventory: InventoryService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.inventory.getProperties().subscribe({ next: p => { this.properties = p.slice(0, 6); this.cdr.detectChanges(); }, error: () => {} });
    this.inventory.getRooms().subscribe({ next: r => { this.rooms = r.filter(x => x.available).slice(0, 6); this.cdr.detectChanges(); }, error: () => {} });
    this.inventory.getRoomTypes().subscribe({ next: rt => { this.roomTypes = rt; this.cdr.detectChanges(); }, error: () => {} });
  }

  getRoomTypeName(room: Room): string { return room.roomType?.typeName ?? 'Standard'; }
}
