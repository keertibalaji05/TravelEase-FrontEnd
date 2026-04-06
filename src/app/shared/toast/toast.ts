import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ToastService, Toast } from '../../core/services/toast';

@Component({ selector: 'app-toast', templateUrl: './toast.html', styleUrls: ['./toast.scss'], standalone: false })
export class ToastComponent implements OnInit {
  toasts: Toast[] = [];
  constructor(private toastSvc: ToastService, private cdr: ChangeDetectorRef) {}
  ngOnInit() {
    this.toastSvc.toasts$.subscribe(t => {
      this.toasts = t;
      this.cdr.detectChanges();
    });
  }
  remove(id: number) { this.toastSvc.remove(id); }
}
