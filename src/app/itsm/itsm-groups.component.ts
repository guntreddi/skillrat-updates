import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface ItsmGroupRow {
  name: string;
  description: string;
  members: number;
}

@Component({
  selector: 'app-itsm-groups',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './itsm-groups.component.html',
})
export class ItsmGroupsComponent {
  searchTerm = '';
  pageSize = 8;
  currentPage = 1;

  groupsData: ItsmGroupRow[] = [
    {
      name: 'L1 Support',
      description: 'First line support for portal tickets',
      members: 6,
    },
    {
      name: 'L2 Support',
      description: 'Escalation group for complex incidents',
      members: 4,
    },
    {
      name: 'Design',
      description: 'UX and UI team supporting ITSM portal',
      members: 3,
    },
    {
      name: 'SRE',
      description: 'Reliability engineers for core platform',
      members: 5,
    },
  ];

  get filteredGroups(): ItsmGroupRow[] {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      return this.groupsData;
    }

    return this.groupsData.filter((g) => {
      const haystack = `${g.name} ${g.description}`.toLowerCase();
      return haystack.includes(term);
    });
  }

  get totalPages(): number {
    const total = this.filteredGroups.length;
    return total === 0 ? 1 : Math.ceil(total / this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get pagedGroups(): ItsmGroupRow[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredGroups.slice(start, start + this.pageSize);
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
