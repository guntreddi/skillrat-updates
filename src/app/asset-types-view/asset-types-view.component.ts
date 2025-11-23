import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface AssetTypeRow {
  code: string;
  name: string;
  category: string;
  createdDate: string;
}

@Component({
  selector: 'app-asset-types-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './asset-types-view.component.html',
})
export class AssetTypesViewComponent {
  searchTerm = '';

  rows: AssetTypeRow[] = [
    {
      code: 'LAPTOP-STD',
      name: 'Standard Laptop',
      category: 'Hardware',
      createdDate: '2024-01-10',
    },
    {
      code: 'LAPTOP-HI',
      name: 'High Performance Laptop',
      category: 'Hardware',
      createdDate: '2024-01-15',
    },
    {
      code: 'SW-OFFICE',
      name: 'Office Productivity Suite',
      category: 'Software',
      createdDate: '2024-02-05',
    },
    {
      code: 'LIC-AV',
      name: 'Antivirus License',
      category: 'License',
      createdDate: '2024-02-20',
    },
  ];

  pageSize = 8;
  currentPage = 1;

  get filteredRows(): AssetTypeRow[] {
    const term = this.searchTerm.toLowerCase().trim();

    if (!term) {
      return this.rows;
    }

    return this.rows.filter((row) => {
      const haystack = `${row.code} ${row.name} ${row.category}`.toLowerCase();
      return haystack.includes(term);
    });
  }

  get totalPages(): number {
    const total = this.filteredRows.length;
    return total === 0 ? 1 : Math.ceil(total / this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get pagedRows(): AssetTypeRow[] {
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
