import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../core/services/user.service';

interface DepartmentSummary {
  code: string;
  name: string;
  head: string;
}

@Component({
  selector: 'app-departments-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './departments-view.component.html',
})
export class DepartmentsViewComponent implements OnInit {
  searchTerm = '';

  isSubmitting = false;

  isAddModalOpen = false;
  newDeptCode = '';
  newDeptName = '';
  newDeptDescription = '';

  pageSize = 20;
  currentPage = 1;
  backendTotalPages = 1;

  departments: DepartmentSummary[] = [
    // Will be replaced by backend data on init.
  ];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadDepartments(1);
  }

  private loadDepartments(page: number): void {
    this.userService.getMyBusiness().subscribe({
      next: (me) => {
        const anyMe = me as any;
        const b2bUnitId = anyMe.b2bUnitId;

        if (!b2bUnitId) {
          return;
        }

        const zeroBasedPage = page - 1;
        const query = this.searchTerm.trim();

        this.userService.getDepartments(b2bUnitId, zeroBasedPage, this.pageSize, {
          query: query || undefined,
          sortBy: 'name',
          direction: 'asc',
        }).subscribe({
          next: (resp: any) => {
            const raw = Array.isArray(resp?.content) ? resp.content : [];

            this.backendTotalPages = resp?.totalPages || 1;
            this.currentPage = (resp?.number ?? zeroBasedPage) + 1;

            this.departments = raw.map((d: any, index: number): DepartmentSummary => ({
              code: d.code || d.id || `DEP-${index + 1}`,
              name: d.name || '',
              head: d.head || '',
            }));
          },
          error: (err) => {
            console.error('Failed to load departments', err);
          },
        });
      },
      error: (err) => {
        console.error('Failed to load business for departments', err);
      },
    });
  }

  openAddDepartmentModal(): void {
    this.isAddModalOpen = true;
  }

  closeAddDepartmentModal(): void {
    if (this.isSubmitting) {
      return;
    }
    this.isAddModalOpen = false;
  }

  get filteredDepartments(): DepartmentSummary[] {
    return this.departments;
  }

  get totalPages(): number {
    return this.backendTotalPages || 1;
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get pagedDepartments(): DepartmentSummary[] {
    return this.filteredDepartments;
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) {
      return;
    }
    this.loadDepartments(page);
  }

  goToPreviousPage(): void {
    if (this.currentPage > 1) {
      this.loadDepartments(this.currentPage - 1);
    }
  }

  goToNextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.loadDepartments(this.currentPage + 1);
    }
  }

  onSearchChange(): void {
    this.loadDepartments(1);
  }

  onAddDepartment(): void {
    if (this.isSubmitting) {
      return;
    }

    const name = this.newDeptName.trim();
    const description = this.newDeptDescription.trim() || 'Handles department operations';

    if (!name) {
      return;
    }

    this.isSubmitting = true;

    this.userService.getMyBusiness().subscribe({
      next: (me) => {
        const anyMe = me as any;
        const b2bUnitId = anyMe.b2bUnitId;

        if (!b2bUnitId) {
          this.isSubmitting = false;
          return;
        }

        const payload = {
          name,
          description,
          b2bUnitId,
          active: true,
        };

        this.userService.createDepartment(payload).subscribe({
          next: () => {
            this.isSubmitting = false;
            this.isAddModalOpen = false;
            this.newDeptName = '';
            this.newDeptDescription = '';
            this.loadDepartments(1);
          },
          error: () => {
            this.isSubmitting = false;
          },
        });
      },
      error: () => {
        this.isSubmitting = false;
      },
    });
  }
}
