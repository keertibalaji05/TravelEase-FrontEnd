import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared-module';
import { LandingComponent } from './landing/landing';
import { HotelsComponent } from './hotels/hotels';
import { RoomsComponent } from './rooms/rooms';

@NgModule({
  declarations: [LandingComponent, HotelsComponent, RoomsComponent],
  imports: [SharedModule],
  exports: [LandingComponent, HotelsComponent, RoomsComponent]
})
export class HomeModule {}
