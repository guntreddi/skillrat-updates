import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface UserGroupRow {
  code: string;
  name: string;
}

@Component({
  selector: 'app-user-groups-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="p-8 space-y-4">
      <div>
        <p class="text-xs font-medium text-primary uppercase tracking-wide">
          Users
        </p>
        <h1 class="text-2xl font-semibold text-neutral-900 mt-1">
          User groups
        </h1>
        <p class="text-sm text-neutral-500 mt-1">
          Manage logical groupings of users that you can use for access control and reporting.
        </p>
      </div>

      <div class="bg-white rounded-2xl border border-neutral-100 shadow-subtle">
        <div
          class="flex items-center justify-between gap-4 px-6 py-4 border-b border-neutral-100"
        >
          <div class="relative w-full max-w-xs">
            <i
              class="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-[11px]"
            ></i>
            <input
              type="text"
              placeholder="Search by code or group name..."
              class="w-full pl-8 pr-3 py-1.5 text-xs border border-neutral-200 rounded-lg bg-neutral-50 focus:outline-none focus:ring-1 focus:ring-primary-300"
              [(ngModel)]="searchTerm"
            />
          </div>
          <div class="flex items-center gap-3">
            <button
              type="button"
              class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary text-white text-xs font-medium shadow-subtle hover:bg-primary-700"
            >
              <i class="fa-solid fa-users"></i>
              <span>User group</span>
            </button>
          </div>
        </div>

        <table class="min-w-full divide-y divide-neutral-100 text-sm">
          <thead class="bg-neutral-50">
            <tr>
              <th
                class="px-6 py-3 text-left text-[11px] font-semibold text-neutral-500 uppercase tracking-wide"
              >
                SN No
              </th>
              <th
                class="px-6 py-3 text-left text-[11px] font-semibold text-neutral-500 uppercase tracking-wide"
              >
                Code
              </th>
              <th
                class="px-6 py-3 text-left text-[11px] font-semibold text-neutral-500 uppercase tracking-wide"
              >
                Group name
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-neutral-100">
            <tr
              *ngFor="let group of pagedGroups; index as i"
              class="hover:bg-neutral-50"
            >
              <td class="px-6 py-3 text-xs text-neutral-500">
                {{ (currentPage - 1) * pageSize + i + 1 }}
              </td>
              <td class="px-6 py-3 text-xs font-medium text-neutral-700">
                {{ group.code }}
              </td>
              <td class="px-6 py-3 text-sm text-neutral-900">
                {{ group.name }}
              </td>
            </tr>
            <tr *ngIf="filteredGroups.length === 0">
              <td
                class="px-6 py-6 text-center text-xs text-neutral-500"
                colspan="3"
              >
                No user groups match your search.
              </td>
            </tr>
          </tbody>
        </table>

        <div
          class="flex items-center justify-between px-6 py-3 border-t border-neutral-100 text-xs text-neutral-600"
        >
          <div>
            Page {{ currentPage }} of {{ totalPages }}
          </div>
          <div class="inline-flex items-center gap-1">
            <button
              type="button"
              class="px-2.5 py-1 rounded-md border border-neutral-200 text-[11px] hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed"
              (click)="prevPage()"
              [disabled]="currentPage === 1"
            >
              Prev
            </button>
            <button
              *ngFor="let p of pages"
              type="button"
              class="px-2.5 py-1 rounded-md border text-[11px]"
              [ngClass]="
                p === currentPage
                  ? 'border-primary-500 bg-primary-50 text-primary-700'
                  : 'border-neutral-200 text-neutral-700 hover:bg-neutral-50'
              "
              (click)="goToPage(p)"
            >
              {{ p }}
            </button>
            <button
              type="button"
              class="px-2.5 py-1 rounded-md border border-neutral-200 text-[11px] hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed"
              (click)="nextPage()"
              [disabled]="currentPage === totalPages"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class UserGroupsViewComponent {
  searchTerm = '';

  pageSize = 8;
  currentPage = 1;

  readonly groups: UserGroupRow[] = [
    { code: 'ADMINS', name: 'Administrators' },
    { code: 'HR-MANAGERS', name: 'HR Managers' },
    { code: 'IT-SUPPORT', name: 'IT Support' },
    { code: 'FIN-APPROVERS', name: 'Finance approvers' },
    { code: 'PROJECT-OWNERS', name: 'Project owners' },
  ];

  get filteredGroups(): UserGroupRow[] {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      return this.groups;
    }
    return this.groups.filter((g) => {
      const haystack = `${g.code} ${g.name}`.toLowerCase();
      return haystack.includes(term);
    });
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredGroups.length / this.pageSize));
  }

  get pagedGroups(): UserGroupRow[] {
    const total = this.totalPages;
    if (this.currentPage > total) {
      this.currentPage = total;
    }
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredGroups.slice(start, start + this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) {
      return;
    }
    this.currentPage = page;
  }

  prevPage(): void {
    this.goToPage(this.currentPage - 1);
  }

  nextPage(): void {
    this.goToPage(this.currentPage + 1);
  }
}
