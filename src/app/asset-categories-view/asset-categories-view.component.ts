import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface AssetCategoryRow {
  code: string;
  name: string;
  type: 'Hardware' | 'Software' | 'License' | 'Service';
  createdDate: string; // ISO date string
}

@Component({
  selector: 'app-asset-categories-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './asset-categories-view.component.html',
})
export class AssetCategoriesViewComponent {
  searchTerm = '';

  typeFilter: 'All' | 'Hardware' | 'Software' | 'License' | 'Service' = 'All';

  rows: AssetCategoryRow[] = [
    {
      code: 'HW-LAPTOP',
      name: 'Laptops',
      type: 'Hardware',
      createdDate: '2024-01-15',
    },
    {
      code: 'HW-MONITOR',
      name: 'Monitors',
      type: 'Hardware',
      createdDate: '2024-01-20',
    },
    {
      code: 'SW-SUBS',
      name: 'SaaS Subscriptions',
      type: 'Software',
      createdDate: '2024-02-05',
    },
    {
      code: 'LIC-MS365',
      name: 'Microsoft 365 Licenses',
      type: 'License',
      createdDate: '2024-02-12',
    },
    {
      code: 'SRV-WARRANTY',
      name: 'Extended Warranty Services',
      type: 'Service',
      createdDate: '2024-03-01',
    },
  ];

  isAddModalOpen = false;

  mode: 'add' | 'edit' = 'add';
  editIndex: number | null = null;
  validationError = '';

  pageSize = 8;
  currentPage = 1;

  newCategory: AssetCategoryRow = {
    code: '',
    name: '',
    type: 'Hardware',
    createdDate: new Date().toISOString().slice(0, 10),
  };

  get filteredRows(): AssetCategoryRow[] {
    const term = this.searchTerm.toLowerCase().trim();
    const typeFilter = this.typeFilter;

    return this.rows.filter((row) => {
      const matchesType =
        typeFilter === 'All' || row.type === typeFilter;

      if (!term) {
        return matchesType;
      }

      const haystack = `${row.code} ${row.name} ${row.type}`.toLowerCase();
      const matchesSearch = haystack.includes(term);

      return matchesType && matchesSearch;
    });
  }

  get totalPages(): number {
    const total = this.filteredRows.length;
    return total === 0 ? 1 : Math.ceil(total / this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get pagedRows(): AssetCategoryRow[] {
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

  openAddModal(): void {
    this.mode = 'add';
    this.editIndex = null;
    this.validationError = '';
    this.isAddModalOpen = true;
    this.newCategory = {
      code: '',
      name: '',
      type: 'Hardware',
      createdDate: new Date().toISOString().slice(0, 10),
    };
  }

  openEditModal(index: number): void {
    const row = this.rows[index];
    if (!row) {
      return;
    }

    this.mode = 'edit';
    this.editIndex = index;
    this.validationError = '';
    this.isAddModalOpen = true;
    this.newCategory = {
      code: row.code,
      name: row.name,
      type: row.type,
      createdDate: row.createdDate,
    };
  }

  closeAddModal(): void {
    this.isAddModalOpen = false;
    this.validationError = '';
    this.editIndex = null;
  }

  saveCategory(): void {
    const trimmedCode = this.newCategory.code.trim();
    const trimmedName = this.newCategory.name.trim();

    if (!trimmedCode || !trimmedName) {
      this.validationError = 'Category code and name are required.';
      return;
    }

    const normalizedCode = trimmedCode.toLowerCase();
    const duplicate = this.rows.some((row, index) => {
      if (this.mode === 'edit' && this.editIndex === index) {
        return false;
      }
      return row.code.toLowerCase() === normalizedCode;
    });

    if (duplicate) {
      this.validationError = 'Category code already exists.';
      return;
    }

    const updated: AssetCategoryRow = {
      code: trimmedCode,
      name: trimmedName,
      type: this.newCategory.type,
      createdDate: this.newCategory.createdDate,
    };

    if (this.mode === 'edit' && this.editIndex !== null) {
      this.rows = this.rows.map((row, index) =>
        index === this.editIndex ? updated : row
      );
    } else {
      this.rows = [updated, ...this.rows];
    }

    this.closeAddModal();
  }

  deleteCategory(index: number): void {
    this.rows = this.rows.filter((_, i) => i !== index);
  }
}
