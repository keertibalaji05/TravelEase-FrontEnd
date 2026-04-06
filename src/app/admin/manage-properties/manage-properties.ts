import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { InventoryService } from '../../core/services/inventory';
import { ToastService } from '../../core/services/toast';
import { Property } from '../../core/models';

@Component({ selector: 'app-manage-properties', templateUrl: './manage-properties.html', styleUrls: ['./manage-properties.scss'], standalone: false })
export class ManagePropertiesComponent implements OnInit {
  properties: Property[] = []; loading = true; showModal = false;
  form: Property = { name: '', location: '' }; saving = false; deleting: number | null = null;

  hotelImages = [
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=500&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=500&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=500&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=500&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=500&q=80&auto=format&fit=crop',
  ];

  constructor(private inventory: InventoryService, private toast: ToastService, private cdr: ChangeDetectorRef) {}
  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.inventory.getProperties().subscribe({
      next: p => { this.properties = p; this.loading = false; this.cdr.detectChanges(); },
      error: () => { this.loading = false; this.cdr.detectChanges(); }
    });
  }

  openModal() { this.form = { name: '', location: '' }; this.showModal = true; }

  save() {
    this.saving = true;
    this.inventory.addProperty(this.form).subscribe({
      next: () => { this.saving = false; this.showModal = false; this.toast.show('Property added!', 'success'); this.load(); },
      error: () => { this.saving = false; this.toast.show('Failed to add property', 'error'); this.cdr.detectChanges(); }
    });
  }

  deleteProperty(p: Property) {
    if (!confirm(`Delete "${p.name}"? This cannot be undone.`)) return;
    this.deleting = p.propertyId!;
    this.inventory.deleteProperty(p.propertyId!).subscribe({
      next: () => {
        this.properties = this.properties.filter(x => x.propertyId !== p.propertyId);
        this.deleting = null;
        this.toast.show('Property deleted', 'success');
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.deleting = null;
        const msg = err.status === 403 ? 'Access denied' : 'Failed to delete property';
        this.toast.show(msg, 'error');
        this.cdr.detectChanges();
      }
    });
  }

  getImage(i: number): string { return this.hotelImages[i % this.hotelImages.length]; }
}
