import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface AttendanceShift {
  code: string;
  shiftName: string;
  country: string;
  project: string | null; // null => company-wise for that country
  timings: string; // e.g. "9:00–18:00" or "1:00–23:00"
}

@Component({
  selector: 'app-attendance-settings-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './attendance-settings-view.component.html',
})
export class AttendanceSettingsViewComponent {
  searchTerm = '';
  countryFilter = 'All';

  // Project filter handled via popup multi-select
  selectedProjectFilters: string[] = [];
  projectFilterSearchTerm = '';
  isProjectFilterOpen = false;

  pageSize = 8;
  currentPage = 1;

  shifts: AttendanceShift[] = [
    {
      code: 'SH-IN-GEN',
      shiftName: 'India General Shift',
      country: 'India',
      project: null,
      timings: '9:00 AM – 6:00 PM',
    },
    {
      code: 'SH-IN-PHX-1',
      shiftName: 'Phoenix Day Shift',
      country: 'India',
      project: 'Project Phoenix',
      timings: '9:00 AM – 6:00 PM',
    },
    {
      code: 'SH-IN-PHX-2',
      shiftName: 'Phoenix Evening Shift',
      country: 'India',
      project: 'Project Phoenix',
      timings: '1:00 PM – 11:00 PM',
    },
    {
      code: 'SH-US-GEN',
      shiftName: 'US General Shift',
      country: 'USA',
      project: null,
      timings: '9:00 AM – 6:00 PM',
    },
  ];

  get countries(): string[] {
    const unique = new Set(this.shifts.map((s) => s.country));
    return ['All', ...Array.from(unique.values()).sort()];
  }

  get projects(): string[] {
    const filteredByCountry =
      this.countryFilter === 'All'
        ? this.shifts
        : this.shifts.filter((s) => s.country === this.countryFilter);
    const unique = new Set(
      filteredByCountry.map((s) => s.project).filter(Boolean) as string[]
    );
    return Array.from(unique.values()).sort();
  }

  get filteredProjectsForPopup(): string[] {
    const term = this.projectFilterSearchTerm.toLowerCase().trim();
    return this.projects.filter((p) =>
      !term ? true : p.toLowerCase().includes(term)
    );
  }

  get filteredShifts(): AttendanceShift[] {
    const term = this.searchTerm.toLowerCase().trim();
    const country = this.countryFilter;
    const projectFilters = this.selectedProjectFilters;
    const hasCompanyWide = projectFilters.includes('COMPANY_WIDE');
    const explicitProjects = projectFilters.filter((p) => p !== 'COMPANY_WIDE');

    return this.shifts.filter((s) => {
      const matchesCountry = country === 'All' || s.country === country;

      const matchesProject = (() => {
        // No project filters selected => include all projects/company-wide
        if (projectFilters.length === 0) {
          return true;
        }

        const isCompanyWide = !s.project;
        const projectName = s.project ?? '';

        if (hasCompanyWide && isCompanyWide) {
          return true;
        }

        if (explicitProjects.length > 0 && projectName) {
          return explicitProjects.includes(projectName);
        }

        return false;
      })();

      const haystack = `${s.code} ${s.shiftName} ${s.country} ${s.project ?? ''} ${s.timings}`.toLowerCase();
      const matchesSearch = !term || haystack.includes(term);

      return matchesCountry && matchesProject && matchesSearch;
    });
  }

  get totalPages(): number {
    const total = this.filteredShifts.length;
    return total === 0 ? 1 : Math.ceil(total / this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get pagedShifts(): AttendanceShift[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredShifts.slice(start, start + this.pageSize);
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) {
      return;
    }
    this.currentPage = page;
  }

  goToPreviousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  goToNextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  // Project filter popup helpers
  openProjectFilter(): void {
    this.isProjectFilterOpen = true;
    this.projectFilterSearchTerm = '';
  }

  closeProjectFilter(): void {
    this.isProjectFilterOpen = false;
  }

  toggleProjectFilter(value: string): void {
    if (this.selectedProjectFilters.includes(value)) {
      this.selectedProjectFilters = this.selectedProjectFilters.filter(
        (v) => v !== value
      );
    } else {
      this.selectedProjectFilters = [...this.selectedProjectFilters, value];
    }
  }

  clearProjectFilters(): void {
    this.selectedProjectFilters = [];
    this.projectFilterSearchTerm = '';
  }
}
