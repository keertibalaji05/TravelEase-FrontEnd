import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { InventoryService } from '../../core/services/inventory';
import { ToastService } from '../../core/services/toast';
import { RoomType } from '../../core/models';

@Component({ selector: 'app-manage-room-types', templateUrl: './manage-room-types.html', standalone: false })
export class ManageRoomTypesComponent implements OnInit {
  roomTypes: RoomType[] = []; loading = true; showModal = false; saving = false;
  form: RoomType = { typeName: '', capacity: 1 };

  constructor(private inventory: InventoryService, private toast: ToastService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.inventory.getRoomTypes().subscribe({
      next: rt => { this.roomTypes = rt; this.loading = false; this.cdr.detectChanges(); },
      error: () => { this.loading = false; this.cdr.detectChanges(); }
    });
  }

  save() {
    this.saving = true;
    this.inventory.addRoomType(this.form).subscribe({
      next: () => {
        this.saving = false; this.showModal = false;
        this.toast.show('Room type added!', 'success');
        this.inventory.getRoomTypes().subscribe({ next: rt => { this.roomTypes = rt; this.cdr.detectChanges(); }, error: () => {} });
      },
      error: () => { this.saving = false; this.toast.show('Failed', 'error'); this.cdr.detectChanges(); }
    });
  }
}
