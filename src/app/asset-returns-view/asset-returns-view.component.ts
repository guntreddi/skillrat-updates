import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

type ReturnStatus = 'Planned' | 'Received' | 'Overdue';

interface AssetReturnRow {
  returnId: string;
  employee: string;
  employeeId: string;
  assetId: string;
  assetName: string;
  expectedOn: string; // ISO date
  receivedOn?: string; // ISO date or undefined
  status: ReturnStatus;
}

@Component({
  selector: 'app-asset-returns-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './asset-returns-view.component.html',
})
export class AssetReturnsViewComponent {
  searchTerm = '';
  statusFilter: ReturnStatus | 'All' = 'All';

  pageSize = 8;
  currentPage = 1;

  rows: AssetReturnRow[] = [
    {
      returnId: 'RET-2025-001',
      employee: 'Former Employee',
      employeeId: 'EMP-1007',
      assetId: 'AST-007',
      assetName: 'Dell Latitude 7390',
      expectedOn: '2025-01-10',
      receivedOn: '2025-01-09',
      status: 'Received',
    },
    {
      returnId: 'RET-2025-002',
      employee: 'Elena Voyage',
      employeeId: 'EMP-1001',
      assetId: 'AST-001',
      assetName: 'Dell Latitude 5420',
      expectedOn: '2025-02-01',
      status: 'Planned',
    },
    {
      returnId: 'RET-2024-089',
      employee: 'Contractor - UX',
      employeeId: 'CNT-204',
      assetId: 'AST-005',
      assetName: 'Lenovo ThinkPad T14',
      expectedOn: '2024-12-31',
      status: 'Overdue',
    },
  ];

  get statuses(): (ReturnStatus | 'All')[] {
    return ['All', 'Planned', 'Received', 'Overdue'];
  }

  get filteredRows(): AssetReturnRow[] {
    const term = this.searchTerm.toLowerCase().trim();
    const status = this.statusFilter;

    return this.rows.filter((r) => {
      const matchesStatus = status === 'All' || r.status === status;
      const haystack = `${r.returnId} ${r.employee} ${r.assetId} ${r.assetName}`.toLowerCase();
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

  get pagedRows(): AssetReturnRow[] {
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
