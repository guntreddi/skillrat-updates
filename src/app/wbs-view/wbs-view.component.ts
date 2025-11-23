import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProjectService, ProjectResponse } from '../core/services/project.service';

interface WbsSummary {
  code: string;
  projectName: string;
  validFrom: string;
  validTo: string;
  resources: number;
  description: string;
}

interface ProjectChoice {
  code: string;
  name: string;
  manager: string;
}

@Component({
  selector: 'app-wbs-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './wbs-view.component.html',
})
export class WbsViewComponent implements OnInit {
  wbsList: WbsSummary[] = [
    {
      code: 'WBS-1001-BE',
      projectName: 'Service Portal Redesign',
      validFrom: '2025-01-15',
      validTo: '2025-04-30',
      resources: 4,
      description: 'Backend implementation for portal redesign',
    },
    {
      code: 'WBS-1001-FE',
      projectName: 'Service Portal Redesign',
      validFrom: '2025-02-01',
      validTo: '2025-05-31',
      resources: 3,
      description: 'Frontend implementation for portal redesign',
    },
    {
      code: 'WBS-2001-QA',
      projectName: 'Incident Automation',
      validFrom: '2025-03-01',
      validTo: '2025-06-30',
      resources: 2,
      description: 'Quality assurance for automation rollout',
    },
  ];

  selectedWbs: WbsSummary | null = null; // editable copy
  selectedWbsOriginal: WbsSummary | null = null; // snapshot for revert

  projectFilter: string = 'All';
  searchTerm: string = '';

  pageSize = 8;
  currentPage = 1;

  projectModalOpen = false;
  projectSearchTerm = '';

  projects: ProjectChoice[] = [];

  newWbsModalOpen = false;
  newWbs: { code: string; validFrom: string; validTo: string; description: string } = {
    code: '',
    validFrom: '',
    validTo: '',
    description: '',
  };

  constructor(private projectService: ProjectService) {}

  ngOnInit(): void {
    this.loadProjectsForModal();
  }

  get projectNames(): string[] {
    const names = this.wbsList.map((w) => w.projectName);
    return Array.from(new Set(names));
  }

  get filteredWbs(): WbsSummary[] {
    const search = this.searchTerm.toLowerCase().trim();
    return this.wbsList.filter((w) => {
      const matchesProject =
        this.projectFilter === 'All' || w.projectName === this.projectFilter;
      const haystack = `${w.code} ${w.projectName}`.toLowerCase();
      const matchesSearch = !search || haystack.includes(search);
      return matchesProject && matchesSearch;
    });
  }

  get totalPages(): number {
    const total = this.filteredWbs.length;
    return total === 0 ? 1 : Math.ceil(total / this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get pagedWbs(): WbsSummary[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredWbs.slice(start, start + this.pageSize);
  }

  get filteredProjects(): ProjectChoice[] {
    const term = this.projectSearchTerm.toLowerCase().trim();
    if (!term) {
      return this.projects;
    }

    return this.projects.filter((p) => {
      const haystack = `${p.code} ${p.name} ${p.manager}`.toLowerCase();
      return haystack.includes(term);
    });
  }

  private loadProjectsForModal(): void {
    // Reuse the same backend source as the Projects list
    this.projectService.getProjects(0, 50).subscribe({
      next: (res) => {
        const content = res?.content || [];
        this.projects = content.map((p: ProjectResponse) => ({
          code: p.code,
          name: p.name,
          // Use client name as a simple stand-in for manager in this modal
          manager: p.client?.name || '—',
        }));
      },
      error: () => {
        // If the API fails, leave the list empty; UI will show "No projects found."
        this.projects = [];
      },
    });
  }

  viewDetails(item: WbsSummary): void {
    this.selectedWbsOriginal = { ...item };
    this.selectedWbs = { ...item };
  }

  backToList(): void {
    this.selectedWbs = null;
    this.selectedWbsOriginal = null;
  }

  openProjectModal(): void {
    this.projectSearchTerm = '';
    this.projectModalOpen = true;
  }

  closeProjectModal(): void {
    this.projectModalOpen = false;
  }

  selectProjectForWbs(project: ProjectChoice): void {
    if (this.selectedWbs) {
      this.selectedWbs.projectName = project.name;
    }
    this.closeProjectModal();
  }

  openNewWbsModal(): void {
    this.newWbs = {
      code: '',
      validFrom: '',
      validTo: '',
      description: '',
    };
    this.newWbsModalOpen = true;
  }

  closeNewWbsModal(): void {
    this.newWbsModalOpen = false;
  }

  createNewWbs(): void {
    const projectName = this.projectFilter !== 'All' ? this.projectFilter : 'New project';

    const trimmedCode = this.newWbs.code.trim();
    if (!trimmedCode) {
      return;
    }

    const newItem: WbsSummary = {
      code: trimmedCode,
      projectName,
      validFrom: this.newWbs.validFrom || '',
      validTo: this.newWbs.validTo || '',
      resources: 0,
      description: this.newWbs.description.trim(),
    };

    this.wbsList = [newItem, ...this.wbsList];
    this.currentPage = 1;
    this.closeNewWbsModal();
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

  get hasUnsavedChanges(): boolean {
    if (!this.selectedWbs || !this.selectedWbsOriginal) {
      return false;
    }

    return (
      this.selectedWbs.code !== this.selectedWbsOriginal.code ||
      this.selectedWbs.projectName !== this.selectedWbsOriginal.projectName ||
      this.selectedWbs.validFrom !== this.selectedWbsOriginal.validFrom ||
      this.selectedWbs.validTo !== this.selectedWbsOriginal.validTo ||
      this.selectedWbs.resources !== this.selectedWbsOriginal.resources
    );
  }

  saveChanges(): void {
    if (!this.selectedWbs || !this.selectedWbsOriginal) {
      return;
    }

    const index = this.wbsList.findIndex(
      (w) =>
        w.code === this.selectedWbsOriginal!.code &&
        w.projectName === this.selectedWbsOriginal!.projectName
    );

    if (index !== -1) {
      this.wbsList[index] = { ...this.selectedWbs };
      this.selectedWbsOriginal = { ...this.selectedWbs };
    }
  }

  revertChanges(): void {
    if (!this.selectedWbsOriginal) {
      return;
    }
    this.selectedWbs = { ...this.selectedWbsOriginal };
  }
}
