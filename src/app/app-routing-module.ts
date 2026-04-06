import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth-guard';
import { AdminGuard } from './core/guards/admin-guard';

// Home components — eagerly loaded so they render instantly on first click
import { LandingComponent } from './home/landing/landing';
import { HotelsComponent } from './home/hotels/hotels';
import { RoomsComponent } from './home/rooms/rooms';

const routes: Routes = [
  // ── Eagerly loaded public routes ──────────────────────────────
  { path: '',       component: LandingComponent },
  { path: 'hotels', component: HotelsComponent },
  { path: 'rooms',  component: RoomsComponent },

  // ── Auth (lazy) ───────────────────────────────────────────────
  { path: 'auth', loadChildren: () => import('./auth/auth-module').then(m => m.AuthModule) },

  // ── Admin (lazy, guard on child routes inside module) ─────────
  { path: 'admin', loadChildren: () => import('./admin/admin-module').then(m => m.AdminModule) },

  // ── User (lazy, guard on child routes inside module) ──────────
  { path: 'user',  loadChildren: () => import('./user/user-module').then(m => m.UserModule) },

  // ── Short aliases ─────────────────────────────────────────────
  { path: 'login',             redirectTo: 'auth/login',             pathMatch: 'full' },
  { path: 'signup',            redirectTo: 'auth/signup',            pathMatch: 'full' },
  { path: 'my-bookings',       redirectTo: 'user/my-bookings',       pathMatch: 'full' },
  { path: 'book-room',         redirectTo: 'user/book-room',         pathMatch: 'full' },
  { path: 'my-bills',          redirectTo: 'user/my-bills',          pathMatch: 'full' },
  { path: 'payment',           redirectTo: 'user/payment',           pathMatch: 'full' },
  { path: 'service-requests',  redirectTo: 'user/service-requests',  pathMatch: 'full' },
  { path: 'my-stays',          redirectTo: 'user/my-stays',          pathMatch: 'full' },
  { path: 'profile',            redirectTo: 'user/profile',           pathMatch: 'full' },

  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'top' })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
