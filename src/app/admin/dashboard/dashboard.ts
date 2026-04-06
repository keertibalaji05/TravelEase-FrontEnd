import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { InventoryService } from '../../core/services/inventory';
import { ReservationService } from '../../core/services/reservation';
import { BillingService } from '../../core/services/billing';
import { GuestService } from '../../core/services/guest';
import { AuthService } from '../../core/services/auth';
import { Reservation } from '../../core/models';

@Component({ selector: 'app-dashboard', templateUrl: './dashboard.html', styleUrls: ['./dashboard.scss'], standalone: false })
export class DashboardComponent implements OnInit {
  stats = { properties: 0, rooms: 0, reservations: 0, bills: 0, requests: 0, users: 0 };
  recentReservations: Reservation[] = [];

  navItems = [
    { path: '/admin/properties',   icon: 'hotel',      label: 'Properties' },
    { path: '/admin/rooms',        icon: 'bed',        label: 'Rooms' },
    { path: '/admin/room-types',   icon: 'tag',        label: 'Room Types' },
    { path: '/admin/reservations', icon: 'calendar',   label: 'Reservations' },
    { path: '/admin/stays',        icon: 'key',        label: 'Stays' },
    { path: '/admin/bills',        icon: 'creditCard', label: 'Bills' },
    { path: '/admin/requests',     icon: 'bell',       label: 'Requests' },
    { path: '/admin/users',        icon: 'users',      label: 'Users' },
  ];

  constructor(
    private inventory: InventoryService,
    private reservation: ReservationService,
    private billing: BillingService,
    private guest: GuestService,
    public auth: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.inventory.getProperties().subscribe({ next: d => { this.stats.properties = d.length; this.cdr.detectChanges(); }, error: () => {} });
    this.inventory.getRooms().subscribe({ next: d => { this.stats.rooms = d.length; this.cdr.detectChanges(); }, error: () => {} });
    this.reservation.getAll().subscribe({ next: d => { this.stats.reservations = d.length; this.recentReservations = d.slice(-5).reverse(); this.cdr.detectChanges(); }, error: () => {} });
    this.billing.getAll().subscribe({ next: d => { this.stats.bills = d.length; this.cdr.detectChanges(); }, error: () => {} });
    this.guest.getAll().subscribe({ next: d => { this.stats.requests = d.length; this.cdr.detectChanges(); }, error: () => {} });
    this.auth.getAllUsers().subscribe({ next: d => { this.stats.users = d.length; this.cdr.detectChanges(); }, error: () => {} });
  }
}
