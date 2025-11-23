import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

type IncidentType = 'Damage' | 'Loss' | 'Theft';
type IncidentStatus = 'Open' | 'In Review' | 'Closed';

interface DamageLossRow {
  incidentId: string;
  date: string; // ISO date
  assetId: string;
  assetName: string;
  reportedBy: string;
  type: IncidentType;
  status: IncidentStatus;
}

@Component({
  selector: 'app-asset-damage-loss-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './asset-damage-loss-view.component.html',
})
export class AssetDamageLossViewComponent {
  searchTerm = '';
  typeFilter: IncidentType | 'All' = 'All';
  statusFilter: IncidentStatus | 'All' = 'All';

  pageSize = 8;
  currentPage = 1;

  rows: DamageLossRow[] = [
    {
      incidentId: 'INC-2025-001',
      date: '2025-01-05',
      assetId: 'AST-008',
      assetName: 'Epson Projector',
      reportedBy: 'Facilities',
      type: 'Damage',
      status: 'In Review',
    },
    {
      incidentId: 'INC-2025-002',
      date: '2025-01-02',
      assetId: 'AST-003',
      assetName: 'MacBook Pro 14"',
      reportedBy: 'Marcus Reid',
      type: 'Loss',
      status: 'Open',
    },
    {
      incidentId: 'INC-2024-043',
      date: '2024-12-10',
      assetId: 'AST-001',
      assetName: 'Dell Latitude 5420',
      reportedBy: 'IT Team',
      type: 'Theft',
      status: 'Closed',
    },
  ];

  get types(): (IncidentType | 'All')[] {
    return ['All', 'Damage', 'Loss', 'Theft'];
  }

  get statuses(): (IncidentStatus | 'All')[] {
    return ['All', 'Open', 'In Review', 'Closed'];
  }

  get filteredRows(): DamageLossRow[] {
    const term = this.searchTerm.toLowerCase().trim();
    const type = this.typeFilter;
    const status = this.statusFilter;

    return this.rows.filter((r) => {
      const matchesType = type === 'All' || r.type === type;
      const matchesStatus = status === 'All' || r.status === status;
      const haystack = `${r.incidentId} ${r.assetId} ${r.assetName} ${r.reportedBy}`.toLowerCase();
      const matchesSearch = !term || haystack.includes(term);
      return matchesType && matchesStatus && matchesSearch;
    });
  }

  get totalPages(): number {
    const total = this.filteredRows.length;
    return total === 0 ? 1 : Math.ceil(total / this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get pagedRows(): DamageLossRow[] {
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
