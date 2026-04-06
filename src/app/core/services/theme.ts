import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type Theme = 'dark' | 'light';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private _theme = new BehaviorSubject<Theme>(this.saved());
  theme$ = this._theme.asObservable();

  constructor() { this.apply(this._theme.value); }

  get current(): Theme { return this._theme.value; }
  get isDark(): boolean { return this._theme.value === 'dark'; }

  private saved(): Theme {
    return (localStorage.getItem('te_theme') as Theme) || 'dark';
  }

  toggle() { this.set(this._theme.value === 'dark' ? 'light' : 'dark'); }

  set(theme: Theme) {
    this._theme.next(theme);
    localStorage.setItem('te_theme', theme);
    this.apply(theme);
  }

  private apply(theme: Theme) {
    document.documentElement.setAttribute('data-theme', theme);
  }
}
