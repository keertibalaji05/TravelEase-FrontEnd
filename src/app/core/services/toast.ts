import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Toast { id: number; message: string; type: 'success' | 'error' | 'info'; }

@Injectable({ providedIn: 'root' })
export class ToastService {
  private toastsSubject = new BehaviorSubject<Toast[]>([]);
  toasts$ = this.toastsSubject.asObservable();
  private counter = 0;

  show(message: string, type: 'success' | 'error' | 'info' = 'info') {
    // Defer to next microtask to avoid ExpressionChangedAfterItHasBeenCheckedError
    setTimeout(() => {
      const id = ++this.counter;
      this.toastsSubject.next([...this.toastsSubject.value, { id, message, type }]);
      setTimeout(() => this.remove(id), 3500);
    }, 0);
  }

  remove(id: number) {
    this.toastsSubject.next(this.toastsSubject.value.filter(t => t.id !== id));
  }
}
