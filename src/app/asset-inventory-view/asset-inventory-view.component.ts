import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

type AssetStatus = 'In Use' | 'In Stock' | 'Retired' | 'Repair';

interface AssetInventoryRow {
  assetId: string;
  name: string;
  category: string;
  owner: string;
  location: string;
  status: AssetStatus;
}

@Component({
  selector: 'app-asset-inventory-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './asset-inventory-view.component.html',
})
export class AssetInventoryViewComponent {
  searchTerm = '';
  categoryFilter = 'All';
  statusFilter: AssetStatus | 'All' = 'All';

  pageSize = 8;
  currentPage = 1;

  rows: AssetInventoryRow[] = [
    {
      assetId: 'AST-001',
      name: 'Dell Latitude 5420',
      category: 'Laptops',
      owner: 'Elena Voyage',
      location: 'Bangalore HQ',
      status: 'In Use',
    },
    {
      assetId: 'AST-002',
      name: 'HP EliteDisplay E24',
      category: 'Monitors',
      owner: 'Unassigned',
      location: 'Bangalore HQ - Store',
      status: 'In Stock',
    },
    {
      assetId: 'AST-003',
      name: 'MacBook Pro 14"',
      category: 'Laptops',
      owner: 'Marcus Reid',
      location: 'Remote',
      status: 'In Use',
    },
    {
      assetId: 'AST-004',
      name: 'Logitech MX Master 3',
      category: 'Peripherals',
      owner: 'Aisha Patel',
      location: 'Hyderabad Office',
      status: 'In Use',
    },
    {
      assetId: 'AST-005',
      name: 'Lenovo ThinkPad T14',
      category: 'Laptops',
      owner: 'Unassigned',
      location: 'Hyderabad Store',
      status: 'In Stock',
    },
    {
      assetId: 'AST-006',
      name: 'Cisco 24-port Switch',
      category: 'Network',
      owner: 'IT Team',
      location: 'Bangalore Server Room',
      status: 'In Use',
    },
    {
      assetId: 'AST-007',
      name: 'Dell Latitude 7390',
      category: 'Laptops',
      owner: 'Former Employee',
      location: 'Bangalore HQ',
      status: 'Retired',
    },
    {
      assetId: 'AST-008',
      name: 'Epson Projector',
      category: 'AV Equipment',
      owner: 'Facilities',
      location: 'Bangalore Conference Room 1',
      status: 'Repair',
    },
    {
      assetId: 'AST-009',
      name: 'Apple Magic Keyboard',
      category: 'Peripherals',
      owner: 'Unassigned',
      location: 'Bangalore HQ - Store',
      status: 'In Stock',
    },
  ];

  get categories(): string[] {
    const set = new Set(this.rows.map((r) => r.category));
    return ['All', ...Array.from(set.values())];
  }

  get statuses(): (AssetStatus | 'All')[] {
    return ['All', 'In Use', 'In Stock', 'Retired', 'Repair'];
  }

  get filteredRows(): AssetInventoryRow[] {
    const term = this.searchTerm.toLowerCase().trim();
    const category = this.categoryFilter;
    const status = this.statusFilter;

    return this.rows.filter((r) => {
      const matchesCategory = category === 'All' || r.category === category;
      const matchesStatus = status === 'All' || r.status === status;
      const haystack = `${r.assetId} ${r.name} ${r.owner} ${r.location}`.toLowerCase();
      const matchesSearch = !term || haystack.includes(term);
      return matchesCategory && matchesStatus && matchesSearch;
    });
  }

  get totalPages(): number {
    const total = this.filteredRows.length;
    return total === 0 ? 1 : Math.ceil(total / this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get pagedRows(): AssetInventoryRow[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredRows.slice(start, start + this.pageSize);
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) {
      return;
    }
    this.currentPage = page;
  }

  goToPreviousPage(): void {
    if (this.currentPage > 1) {
      this.goToPage(this.currentPage - 1);
    }
  }

  goToNextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.goToPage(this.currentPage + 1);
    }
  }
}
