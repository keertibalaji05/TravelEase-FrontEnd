import { Component, OnInit } from '@angular/core';
import { ThemeService } from './core/services/theme';

@Component({ selector: 'app-root', templateUrl: './app.html', styleUrls: ['./app.scss'], standalone: false })
export class AppComponent implements OnInit {
  constructor(private theme: ThemeService) {}
  ngOnInit() { /* ThemeService constructor already applies saved theme */ }
}
