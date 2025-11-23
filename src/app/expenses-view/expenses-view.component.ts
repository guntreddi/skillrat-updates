import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface ExpenseRow {
  date: string;
  employee: string;
  category: string;
  amount: number;
  status: 'Pending' | 'Approved' | 'Rejected';
}

@Component({
  selector: 'app-expenses-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './expenses-view.component.html',
})
export class ExpensesViewComponent {
  searchTerm = '';
  categoryFilter = 'All';
  statusFilter = 'All';

  pageSize = 8;
  currentPage = 1;

  rows: ExpenseRow[] = [
    {
      date: '2025-01-10',
      employee: 'Elena Voyage',
      category: 'Travel',
      amount: 18500,
      status: 'Approved',
    },
    {
      date: '2025-01-09',
      employee: 'Marcus Reid',
      category: 'Meals',
      amount: 2400,
      status: 'Pending',
    },
    {
      date: '2025-01-08',
      employee: 'Aisha Patel',
      category: 'Supplies',
      amount: 1200,
      status: 'Rejected',
    },
    {
      date: '2025-01-06',
      employee: 'Elena Voyage',
      category: 'Software',
      amount: 42000,
      status: 'Approved',
    },
    {
      date: '2025-01-05',
      employee: 'Marcus Reid',
      category: 'Travel',
      amount: 9800,
      status: 'Approved',
    },
    {
      date: '2025-01-03',
      employee: 'Aisha Patel',
      category: 'Meals',
      amount: 1600,
      status: 'Pending',
    },
    {
      date: '2024-12-30',
      employee: 'Elena Voyage',
      category: 'Training',
      amount: 32500,
      status: 'Approved',
    },
    {
      date: '2024-12-27',
      employee: 'Marcus Reid',
      category: 'Supplies',
      amount: 4500,
      status: 'Approved',
    },
    {
      date: '2024-12-24',
      employee: 'Aisha Patel',
      category: 'Travel',
      amount: 7300,
      status: 'Rejected',
    },
  ];

  get categories(): string[] {
    const set = new Set(this.rows.map((r) => r.category));
    return ['All', ...Array.from(set.values())];
  }

  get statuses(): string[] {
    return ['All', 'Pending', 'Approved', 'Rejected'];
  }

  get filteredRows(): ExpenseRow[] {
    const term = this.searchTerm.toLowerCase().trim();
    const category = this.categoryFilter;
    const status = this.statusFilter;

    return this.rows.filter((r) => {
      const matchesCategory = category === 'All' || r.category === category;
      const matchesStatus = status === 'All' || r.status === status;
      const haystack = `${r.employee} ${r.category}`.toLowerCase();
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

  get pagedRows(): ExpenseRow[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredRows.slice(start, start + this.pageSize);
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
  }

  goToPreviousPage(): void {
    if (this.currentPage > 1) this.currentPage--;
  }

  goToNextPage(): void {
    if (this.currentPage < this.totalPages) this.currentPage++;
  }
}
