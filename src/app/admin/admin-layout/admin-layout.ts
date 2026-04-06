import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth';
import { Router } from '@angular/router';

@Component({ selector: 'app-admin-layout', templateUrl: './admin-layout.html', styleUrls: ['./admin-layout.scss'], standalone: false })
export class AdminLayoutComponent {
  navItems = [
    { path: '/admin',              icon: 'chart',    label: 'Dashboard' },
    { path: '/admin/properties',   icon: 'hotel',    label: 'Properties' },
    { path: '/admin/rooms',        icon: 'bed',      label: 'Rooms' },
    { path: '/admin/room-types',   icon: 'tag',      label: 'Room Types' },
    { path: '/admin/reservations', icon: 'calendar', label: 'Reservations' },
    { path: '/admin/stays',        icon: 'key',      label: 'Stays' },
    { path: '/admin/bills',        icon: 'creditCard', label: 'Bills' },
    { path: '/admin/requests',     icon: 'bell',     label: 'Requests' },
    { path: '/admin/users',        icon: 'users',    label: 'Users' },
  ];
  constructor(public auth: AuthService, private router: Router) {}
  logout() { this.auth.logout(); }
}
