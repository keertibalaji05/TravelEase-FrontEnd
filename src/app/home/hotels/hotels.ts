import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { InventoryService } from '../../core/services/inventory';
import { Property } from '../../core/models';

@Component({ selector: 'app-hotels', templateUrl: './hotels.html', styleUrls: ['./hotels.scss'], standalone: false })
export class HotelsComponent implements OnInit {
  properties: Property[] = [];
  filtered: Property[] = [];
  search = '';
  loading = true;

  images = [
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=500&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=500&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=500&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=500&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=500&q=80&auto=format&fit=crop',
  ];

  constructor(private inventory: InventoryService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.inventory.getProperties().subscribe({
      next: p => { this.properties = p; this.filtered = p; this.loading = false; this.cdr.detectChanges(); },
      error: () => { this.loading = false; this.cdr.detectChanges(); }
    });
  }

  onSearch() {
    const q = this.search.toLowerCase();
    this.filtered = this.properties.filter(p =>
      p.name.toLowerCase().includes(q) || p.location.toLowerCase().includes(q)
    );
  }
}
