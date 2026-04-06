import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { StayService } from '../../core/services/stay';
import { AuthService } from '../../core/services/auth';
import { Stay } from '../../core/models';

@Component({ selector: 'app-my-stays', templateUrl: './my-stays.html', standalone: false })
export class MyStaysComponent implements OnInit {
  stays: Stay[] = []; loading = true;
  constructor(private svc: StayService, private auth: AuthService, private cdr: ChangeDetectorRef) {}
  ngOnInit() {
    const uid = this.auth.currentUser?.userId;
    this.svc.getAll().subscribe({
      next: s => { this.stays = s.filter(st => st.userId === uid); this.loading = false; this.cdr.detectChanges(); },
      error: () => { this.loading = false; this.cdr.detectChanges(); }
    });
  }
}
