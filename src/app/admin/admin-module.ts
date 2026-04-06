import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../shared/shared-module';
import { AdminGuard } from '../core/guards/admin-guard';
import { AdminLayoutComponent } from './admin-layout/admin-layout';
import { DashboardComponent } from './dashboard/dashboard';
import { ManagePropertiesComponent } from './manage-properties/manage-properties';
import { ManageRoomsComponent } from './manage-rooms/manage-rooms';
import { ManageRoomTypesComponent } from './manage-room-types/manage-room-types';
import { ManageReservationsComponent } from './manage-reservations/manage-reservations';
import { ManageStaysComponent } from './manage-stays/manage-stays';
import { ManageBillsComponent } from './manage-bills/manage-bills';
import { ManageRequestsComponent } from './manage-requests/manage-requests';
import { ManageUsersComponent } from './manage-users/manage-users';

const routes: Routes = [
  {
    path: '', component: AdminLayoutComponent, canActivate: [AdminGuard],
    children: [
      { path: '',             component: DashboardComponent,          canActivate: [AdminGuard] },
      { path: 'properties',   component: ManagePropertiesComponent,   canActivate: [AdminGuard] },
      { path: 'rooms',        component: ManageRoomsComponent,        canActivate: [AdminGuard] },
      { path: 'room-types',   component: ManageRoomTypesComponent,    canActivate: [AdminGuard] },
      { path: 'reservations', component: ManageReservationsComponent, canActivate: [AdminGuard] },
      { path: 'stays',        component: ManageStaysComponent,        canActivate: [AdminGuard] },
      { path: 'bills',        component: ManageBillsComponent,        canActivate: [AdminGuard] },
      { path: 'requests',     component: ManageRequestsComponent,     canActivate: [AdminGuard] },
      { path: 'users',        component: ManageUsersComponent,        canActivate: [AdminGuard] },
    ]
  }
];

@NgModule({
  declarations: [
    AdminLayoutComponent, DashboardComponent, ManagePropertiesComponent, ManageRoomsComponent,
    ManageRoomTypesComponent, ManageReservationsComponent, ManageStaysComponent,
    ManageBillsComponent, ManageRequestsComponent, ManageUsersComponent
  ],
  imports: [SharedModule, RouterModule.forChild(routes)]
})
export class AdminModule {}
