import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface TeamMemberRow {
  employeeName: string;
  employeeEmail: string;
  wbsCode: string;
  group: string;
}

@Component({
  selector: 'app-itsm-teams',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './itsm-teams.component.html',
})
export class ItsmTeamsComponent {
  searchTerm = '';
  groupFilter = 'All';

  pageSize = 8;
  currentPage = 1;

  members: TeamMemberRow[] = [
    {
      employeeName: 'Elena Voyage',
      employeeEmail: 'elena.voyage@example.com',
      wbsCode: 'WBS-1001-BE',
      group: 'L1 Support',
    },
    {
      employeeName: 'Marcus Reid',
      employeeEmail: 'marcus.reid@example.com',
      wbsCode: 'WBS-1001-FE',
      group: 'L2 Support',
    },
    {
      employeeName: 'Aisha Patel',
      employeeEmail: 'aisha.patel@example.com',
      wbsCode: 'WBS-2001-QA',
      group: 'L1 Support',
    },
    {
      employeeName: 'Contractor - UX',
      employeeEmail: 'ux.contractor@example.com',
      wbsCode: 'WBS-1001-FE',
      group: 'Design',
    },
  ];

  get groups(): string[] {
    const set = new Set(this.members.map((m) => m.group));
    return ['All', ...Array.from(set.values())];
  }

  get filteredMembers(): TeamMemberRow[] {
    const term = this.searchTerm.toLowerCase().trim();
    const group = this.groupFilter;

    return this.members.filter((m) => {
      const matchesGroup = group === 'All' || m.group === group;
      if (!term) {
        return matchesGroup;
      }
      const haystack = `${m.employeeName} ${m.employeeEmail} ${m.wbsCode} ${m.group}`.toLowerCase();
      const matchesSearch = haystack.includes(term);
      return matchesGroup && matchesSearch;
    });
  }

  get totalPages(): number {
    const total = this.filteredMembers.length;
    return total === 0 ? 1 : Math.ceil(total / this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get pagedMembers(): TeamMemberRow[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredMembers.slice(start, start + this.pageSize);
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
