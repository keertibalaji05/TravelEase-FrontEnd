import { ChangeDetectorRef, Component, HostListener, OnInit } from '@angular/core';
import { AuthService } from '../../core/services/auth';
import { ThemeService } from '../../core/services/theme';
import { Router } from '@angular/router';

@Component({ selector: 'app-navbar', templateUrl: './navbar.html', styleUrls: ['./navbar.scss'], standalone: false })
export class NavbarComponent implements OnInit {
  menuOpen = false;
  scrolled = false;

  constructor(public auth: AuthService, public theme: ThemeService, private router: Router, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.theme.theme$.subscribe(() => this.cdr.detectChanges()); }

  @HostListener('window:scroll')
  onScroll() { this.scrolled = window.scrollY > 10; }

  logout() { this.auth.logout(); this.menuOpen = false; }
  toggleMenu() { this.menuOpen = !this.menuOpen; }
  closeMenu() { this.menuOpen = false; }
}
