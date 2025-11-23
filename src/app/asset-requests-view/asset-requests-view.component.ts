import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

type RequestStatus = 'Pending' | 'Approved' | 'Rejected';

interface AssetRequestRow {
  requestId: string;
  requestedBy: string;
  requestedOn: string; // ISO date
  item: string;
  justification: string;
  status: RequestStatus;
}

@Component({
  selector: 'app-asset-requests-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './asset-requests-view.component.html',
})
export class AssetRequestsViewComponent {
  searchTerm = '';
  statusFilter: RequestStatus | 'All' = 'All';

  pageSize = 8;
  currentPage = 1;

  rows: AssetRequestRow[] = [
    {
      requestId: 'REQ-2025-001',
      requestedBy: 'Elena Voyage',
      requestedOn: '2025-01-08',
      item: 'Dell Latitude 5420',
      justification: 'New joiner - Product Manager',
      status: 'Pending',
    },
    {
      requestId: 'REQ-2025-002',
      requestedBy: 'Marcus Reid',
      requestedOn: '2025-01-06',
      item: '24" Monitor',
      justification: 'Dual monitor setup for analytics work',
      status: 'Approved',
    },
    {
      requestId: 'REQ-2025-003',
      requestedBy: 'Aisha Patel',
      requestedOn: '2025-01-04',
      item: 'MacBook Pro 14"',
      justification: 'Performance upgrade for design workload',
      status: 'Rejected',
    },
    {
      requestId: 'REQ-2024-117',
      requestedBy: 'Dev Team',
      requestedOn: '2024-12-20',
      item: 'Staging environment server',
      justification: 'Dedicated environment for release validation',
      status: 'Approved',
    },
  ];

  get statuses(): (RequestStatus | 'All')[] {
    return ['All', 'Pending', 'Approved', 'Rejected'];
  }

  get filteredRows(): AssetRequestRow[] {
    const term = this.searchTerm.toLowerCase().trim();
    const status = this.statusFilter;

    return this.rows.filter((r) => {
      const matchesStatus = status === 'All' || r.status === status;
      const haystack = `${r.requestId} ${r.requestedBy} ${r.item} ${r.justification}`.toLowerCase();
      const matchesSearch = !term || haystack.includes(term);
      return matchesStatus && matchesSearch;
    });
  }

  get totalPages(): number {
    const total = this.filteredRows.length;
    return total === 0 ? 1 : Math.ceil(total / this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get pagedRows(): AssetRequestRow[] {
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
