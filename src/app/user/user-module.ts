import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../shared/shared-module';
import { AuthGuard } from '../core/guards/auth-guard';
import { MyBookingsComponent } from './my-bookings/my-bookings';
import { BookRoomComponent } from './book-room/book-room';
import { MyBillsComponent } from './my-bills/my-bills';
import { PaymentComponent } from './payment/payment';
import { ServiceRequestsComponent } from './service-requests/service-requests';
import { MyStaysComponent } from './my-stays/my-stays';
import { ProfileComponent } from './profile/profile';

const routes: Routes = [
  { path: 'profile',          component: ProfileComponent,          canActivate: [AuthGuard] },
  { path: 'my-bookings',      component: MyBookingsComponent,       canActivate: [AuthGuard] },
  { path: 'book-room',        component: BookRoomComponent,         canActivate: [AuthGuard] },
  { path: 'my-bills',         component: MyBillsComponent,          canActivate: [AuthGuard] },
  { path: 'payment',          component: PaymentComponent,          canActivate: [AuthGuard] },
  { path: 'service-requests', component: ServiceRequestsComponent,  canActivate: [AuthGuard] },
  { path: 'my-stays',         component: MyStaysComponent,          canActivate: [AuthGuard] },
];

@NgModule({
  declarations: [ProfileComponent, MyBookingsComponent, BookRoomComponent, MyBillsComponent,
                 PaymentComponent, ServiceRequestsComponent, MyStaysComponent],
  imports: [SharedModule, RouterModule.forChild(routes)]
})
export class UserModule {}
