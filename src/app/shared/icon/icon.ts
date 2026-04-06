import { Component, Input, OnChanges } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ICONS } from '../../core/icons';

@Component({
  selector: 'app-icon',
  template: `<span class="icon" [style.width.px]="size" [style.height.px]="size" [innerHTML]="svg"></span>`,
  styles: [`.icon { display:inline-flex; align-items:center; justify-content:center; flex-shrink:0; } .icon ::ng-deep svg { width:100%; height:100%; }`],
  standalone: false
})
export class IconComponent implements OnChanges {
  @Input() name = '';
  @Input() size = 20;
  svg: SafeHtml = '';
  constructor(private sanitizer: DomSanitizer) {}
  ngOnChanges() {
    const raw = ICONS[this.name] ?? ICONS['star'];
    this.svg = this.sanitizer.bypassSecurityTrustHtml(raw);
  }
}
