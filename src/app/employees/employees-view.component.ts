import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EmployeeResponse, EmployeesListResponse, MeBusinessResponse, UserService } from '../core/services/user.service';

interface EmployeeSummary {
  id: string;
  indexLabel: string;
  firstName: string;
  designation: string;
  employmentType: string;
}

@Component({
  selector: 'app-employees-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employees-view.component.html',
})
export class EmployeesViewComponent implements OnInit {
  searchTerm = '';
  pageSize = 10;
  currentPage = 1;

  employees: EmployeeSummary[] = [];
  totalElements = 0;
  isLoading = false;
  isError = false;

  employmentFilter: string | null = null;
  designationFilter: string | null = null;

  employmentTypes: string[] = ['FULL TIME', 'PART TIME', 'CONTRACT', 'INTERN', 'CONSULTANT'];
  designations: string[] = [];

  selectedEmployee: any | null = null;
  editableEmployee: any | null = null;
  isEditingDetails = false;

  private b2bUnitId: string | null = null;

  constructor(
    private userService: UserService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadBusinessContext();
  }

  private loadBusinessContext(): void {
    this.isLoading = true;
    this.isError = false;
    this.userService.getMyBusiness().subscribe({
      next: (me: MeBusinessResponse) => {
        this.b2bUnitId = me.b2bUnitId;
        this.loadEmployees();
      },
      error: () => {
        this.isLoading = false;
        this.isError = true;
      },
    });
  }

  private loadEmployees(): void {
    if (!this.b2bUnitId) {
      this.isLoading = false;
      this.isError = true;
      return;
    }

    this.isLoading = true;
    this.isError = false;

    const page = this.currentPage - 1;
    const size = this.pageSize;
    const term = this.searchTerm.trim();

    this.userService
      .getEmployees(this.b2bUnitId, page, size, {
        q: term || undefined,
        sort: 'hireDate,desc',
      })
      .subscribe({
        next: (resp: EmployeesListResponse) => {
          this.totalElements = resp.total || 0;
          this.currentPage = (resp.page ?? page) + 1;

          const items = Array.isArray(resp.items) ? resp.items : [];
          this.employees = items.map((e: EmployeeResponse, index: number): EmployeeSummary => {
            const labelIndex = index + 1 + page * size;
            const fullName = `${e.firstName || ''} ${e.lastName || ''}`.trim();

            let employmentLabel = e.employmentType || '';
            switch (e.employmentType) {
              case 'FULL_TIME':
                employmentLabel = 'FULL TIME';
                break;
              case 'PART_TIME':
                employmentLabel = 'PART TIME';
                break;
              case 'CONTRACT':
                employmentLabel = 'CONTRACT';
                break;
              case 'INTERN':
                employmentLabel = 'INTERN';
                break;
              case 'CONSULTANT':
                employmentLabel = 'CONSULTANT';
                break;
              default:
                employmentLabel = e.employmentType || '';
            }

            return {
              id: e.id,
              indexLabel: `EMP-${labelIndex}`,
              firstName: fullName || e.email,
              designation: e.designation,
              employmentType: employmentLabel,
            };
          });

          this.isLoading = false;
        },
        error: () => {
          this.isLoading = false;
          this.isError = true;
        },
      });
  }

  get totalPages(): number {
    const total = this.totalElements;
    return total === 0 ? 1 : Math.ceil(total / this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) {
      return;
    }
    this.currentPage = page;
    this.loadEmployees();
  }

  goToPreviousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadEmployees();
    }
  }

  goToNextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadEmployees();
    }
  }

  onSearchChanged(): void {
    this.currentPage = 1;
    this.loadEmployees();
  }

  onAddEmployee(): void {
    this.router.navigate(['/employees/new']);
  }

  viewEmployeeDetails(emp: EmployeeSummary): void {
    if (!emp) {
      return;
    }
    this.router.navigate(['/employees', emp.id, 'edit']);
  }

  startEdit(): void {
    if (!this.selectedEmployee) {
      return;
    }
    this.isEditingDetails = true;
    this.editableEmployee = { ...this.selectedEmployee };
  }

  cancelEdit(): void {
    this.isEditingDetails = false;
    this.editableEmployee = null;
  }

  saveDetails(): void {
    if (!this.editableEmployee) {
      return;
    }
    this.selectedEmployee = { ...this.editableEmployee };
    this.isEditingDetails = false;
  }
}
