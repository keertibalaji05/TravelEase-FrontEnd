import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NavbarComponent } from './navbar/navbar';
import { FooterComponent } from './footer/footer';
import { ToastComponent } from './toast/toast';
import { IconComponent } from './icon/icon';

@NgModule({
  declarations: [NavbarComponent, FooterComponent, ToastComponent, IconComponent],
  imports: [CommonModule, RouterModule, FormsModule, ReactiveFormsModule],
  exports: [NavbarComponent, FooterComponent, ToastComponent, IconComponent,
            CommonModule, RouterModule, FormsModule, ReactiveFormsModule]
})
export class SharedModule {}
