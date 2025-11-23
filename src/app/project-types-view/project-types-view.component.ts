import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface ProjectTypeRow {
  name: string;
  description?: string;
}

@Component({
  selector: 'app-project-types-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div id="project-types-view" class="p-8">
      <div class="flex items-center justify-between mb-6">
        <div>
          <h1 class="text-2xl font-semibold text-neutral-900 mb-1">Project types</h1>
          <p class="text-sm text-neutral-500">
            Manage the types available when creating projects.
          </p>
        </div>
      </div>

      <div
        class="bg-white rounded-2xl border border-neutral-100 shadow-subtle mb-6"
      >
        <div
          class="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-neutral-100"
        >
          <div class="flex items-center gap-3">
            <div class="relative">
              <i
                class="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-xs"
              ></i>
              <input
                type="text"
                [(ngModel)]="searchTerm"
                placeholder="Search project types"
                class="pl-8 pr-3 py-1.5 text-xs border border-neutral-200 rounded-lg bg-neutral-50 focus:outline-none focus:ring-1 focus:ring-primary-300"
              />
            </div>
          </div>
          <div class="flex items-center gap-2">
            <button
              type="button"
              class="inline-flex items-center px-3 py-1.5 text-xs font-medium rounded-lg bg-primary text-white shadow-subtle hover:bg-primary-700"
              (click)="onAddType()"
            >
              <i class="fa-solid fa-plus mr-2"></i>
              Add type
            </button>
          </div>
        </div>

        <div>
          <table class="min-w-full divide-y divide-neutral-100 text-sm">
            <thead class="bg-neutral-50">
              <tr>
                <th
                  class="px-6 py-3 text-left text-[11px] font-semibold text-neutral-500 uppercase tracking-wide w-24"
                >
                  SL No
                </th>
                <th
                  class="px-6 py-3 text-left text-[11px] font-semibold text-neutral-500 uppercase tracking-wide"
                >
                  Project type
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-neutral-100">
              <tr *ngFor="let row of pagedRows; let i = index" class="hover:bg-neutral-50">
                <td class="px-6 py-3 text-xs font-medium text-neutral-700">
                  {{ (currentPage - 1) * pageSize + i + 1 }}
                </td>
                <td class="px-6 py-3 text-sm text-neutral-800">
                  {{ row.name }}
                </td>
              </tr>
              <tr *ngIf="pagedRows.length === 0">
                <td
                  colspan="2"
                  class="px-6 py-4 text-xs text-neutral-500 text-center"
                >
                  No project types found.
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
                (click)="goToPreviousPage()"
                [disabled]="currentPage === 1"
              >
                Prev
              </button>
              <ng-container *ngFor="let page of pages">
                <button
                  type="button"
                  class="px-2.5 py-1 rounded-md border text-[11px]"
                  [ngClass]="
                    page === currentPage
                      ? 'border-primary-500 bg-primary-50 text-primary-700'
                      : 'border-neutral-200 text-neutral-700 hover:bg-neutral-50'
                  "
                  (click)="goToPage(page)"
                >
                  {{ page }}
                </button>
              </ng-container>
              <button
                type="button"
                class="px-2.5 py-1 rounded-md border border-neutral-200 text-[11px] hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed"
                (click)="goToNextPage()"
                [disabled]="currentPage === totalPages"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Add Type Modal -->
      <div
        *ngIf="showAddModal"
        class="fixed inset-0 z-40 flex items-center justify-center bg-black/30"
      >
        <div
          class="bg-white rounded-2xl shadow-xl w-full max-w-md border border-neutral-100"
        >
          <div class="px-5 py-4 border-b border-neutral-100 flex items-center justify-between">
            <h2 class="text-sm font-semibold text-neutral-900">Add project type</h2>
            <button
              type="button"
              class="text-neutral-400 hover:text-neutral-600"
              (click)="closeAddModal()"
            >
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
          <div class="px-5 py-4 space-y-4 text-sm">
            <div>
              <label class="block text-xs font-medium text-neutral-700 mb-1">Name</label>
              <input
                type="text"
                [(ngModel)]="newTypeName"
                (ngModelChange)="onNameChange($event)"
                class="w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-1 focus:ring-primary-400"
                placeholder="e.g., IMPLEMENTATION"
              />
              <div
                *ngIf="nameError"
                class="mt-1 text-xs text-red-600"
              >
                {{ nameError }}
              </div>
            </div>
            <div>
              <label class="block text-xs font-medium text-neutral-700 mb-1">Description</label>
              <textarea
                [(ngModel)]="newTypeDescription"
                rows="3"
                class="w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-1 focus:ring-primary-400"
                placeholder="Short description of where this project type is used"
              ></textarea>
            </div>
          </div>
          <div class="px-5 py-3 border-t border-neutral-100 flex items-center justify-end gap-2">
            <button
              type="button"
              class="px-3 py-1.5 text-xs font-medium text-neutral-700 bg-neutral-100 rounded-lg border border-neutral-200 hover:bg-neutral-200"
              (click)="closeAddModal()"
            >
              Cancel
            </button>
            <button
              type="button"
              class="px-3 py-1.5 text-xs font-medium text-white bg-primary rounded-lg shadow-subtle hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
              (click)="saveNewType()"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ProjectTypesViewComponent {
  searchTerm = '';

  showAddModal = false;
  newTypeName = '';
  newTypeDescription = '';
  nameError = '';

  pageSize = 8;
  currentPage = 1;

  private allRows: ProjectTypeRow[] = [
    { name: 'IMPLEMENTATION' },
    { name: 'SUPPORT' },
    { name: 'INTERNAL' },
  ];

  get filteredRows(): ProjectTypeRow[] {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      return this.allRows;
    }
    return this.allRows.filter((row) => row.name.toLowerCase().includes(term));
  }

  onNameChange(value: string): void {
    this.newTypeName = (value || '').toUpperCase();
  }

  get totalPages(): number {
    const total = this.filteredRows.length;
    return total === 0 ? 1 : Math.ceil(total / this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get pagedRows(): ProjectTypeRow[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredRows.slice(start, start + this.pageSize);
  }

  onAddType(): void {
    this.nameError = '';
    this.newTypeName = '';
    this.newTypeDescription = '';
    this.showAddModal = true;
  }

  closeAddModal(): void {
    this.showAddModal = false;
  }

  saveNewType(): void {
    const trimmedName = (this.newTypeName || '').trim();
    if (!trimmedName) {
      this.nameError = 'Name is required.';
      return;
    }

    this.allRows = [
      ...this.allRows,
      {
        name: trimmedName.toUpperCase(),
        description: this.newTypeDescription?.trim() || undefined,
      },
    ];

    this.showAddModal = false;
    this.nameError = '';

    // Keep user on last page to see the new type
    this.currentPage = this.totalPages;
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
