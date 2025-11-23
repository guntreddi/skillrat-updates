import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {
  ProjectDetails,
  ProjectDetailsComponent,
  WbsItem,
} from '../project-details/project-details.component';
import { ProjectService, ProjectResponse } from '../core/services/project.service';

interface ProjectSummary {
  id: string;
  indexLabel: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  status: string;
}

@Component({
  selector: 'app-projects-view',
  standalone: true,
  imports: [CommonModule, FormsModule, ProjectDetailsComponent],
  templateUrl: './projects-view.component.html',
})
export class ProjectsViewComponent implements OnInit {
  selectedProject: ProjectDetails | null = null;
  editableProject: ProjectDetails | null = null;
  wbsList: WbsItem[] = [];

  searchTerm = '';
  typeFilter = 'All';

  projectTypes: string[] = ['All', 'STANDARD', 'ACTIVE', 'INACTIVE'];

  pageSize = 8;
  currentPage = 1;

  projects: ProjectSummary[] = [];

  isLoading = false;
  isError = false;

  isEditingProjectDetails = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private projectService: ProjectService,
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id) {
        this.loadProjectDetails(id);
      } else {
        // Ensure we show the list view when there is no project code in the URL
        this.selectedProject = null;
        this.wbsList = [];
        this.loadProjects();
      }
    });
  }

  get filteredProjects(): ProjectSummary[] {
    return this.projects.filter((p) => {
      const term = this.searchTerm.toLowerCase().trim();
      const haystack = `${p.indexLabel} ${p.name}`.toLowerCase();
      const matchesSearch = !term || haystack.includes(term);
      return matchesSearch;
    });
  }

  get totalPages(): number {
    const total = this.filteredProjects.length;
    return total === 0 ? 1 : Math.ceil(total / this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get pagedProjects(): ProjectSummary[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredProjects.slice(start, start + this.pageSize);
  }

  private loadProjects(): void {
    this.isLoading = true;
    this.isError = false;

    const page = this.currentPage - 1;
    const size = this.pageSize;

    this.projectService.getProjects(page, size).subscribe({
      next: (res) => {
        this.projects = (res.content || []).map((p: ProjectResponse, index: number) => ({
          id: p.id,
          indexLabel: `PRJ-${index + 1 + page * size}`,
          name: p.name,
          description: p.description,
          startDate: p.startDate,
          endDate: p.endDate,
          status: p.status,
        }));
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        this.isError = true;
      },
    });
  }

  onProjectRowClick(projectId: string): void {
    this.router.navigate(['/projects', projectId]);
  }

  private loadProjectDetails(projectId: string): void {
    this.isLoading = true;
    this.isError = false;
    this.selectedProject = null;
    this.wbsList = [];

    this.projectService.getProjectById(projectId).subscribe({
      next: (p: ProjectResponse) => {
        this.selectedProject = {
          id: p.id,
          createdDate: p.createdDate,
          updatedDate: p.updatedDate,
          createdBy: p.createdBy,
          updatedBy: p.updatedBy,
          tenantId: p.tenantId,
          b2bUnitId: p.b2bUnitId,
          holidayCalendarId: p.holidayCalendarId,
          code: p.code,
          name: p.name,
          status: p.status,
          // Map backend status to a simple priority label for now
          priority: 'Standard',
          projectType: (p as any).projectType || 'INTERNAL',
          startDate: p.startDate,
          endDate: p.endDate,
          description: p.description,
          assignedUsers: Array.isArray(p.members) ? p.members.length : 0,
          clientName: p.client?.name,
          clientPrimaryContactEmail: p.client?.primaryContactEmail,
          clientSecondaryContactEmail: p.client?.secondaryContactEmail,
          membersCount: Array.isArray(p.members) ? p.members.length : 0,
        };
        this.editableProject = { ...this.selectedProject };
        this.isEditingProjectDetails = false;
        this.wbsList = [];
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        this.isError = true;
      },
    });
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) {
      return;
    }
    this.currentPage = page;
    this.loadProjects();
  }

  goToPreviousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadProjects();
    }
  }

  goToNextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadProjects();
    }
  }

  onCreateProject(): void {
    this.router.navigate(['/projects/new']);
  }

  navigateBackToList(): void {
    this.router.navigate(['/projects']);
  }

  goToIncidentManagementFromProject(): void {
    // Open ITSM dashboard in a new tab; current project selection in header is preserved
    const url = this.router.serializeUrl(this.router.createUrlTree(['/itsm']));
    window.open(url, '_blank');
  }

  onProjectFieldChanged(): void {
    if (this.selectedProject && this.editableProject) {
      this.isEditingProjectDetails = true;
    }
  }

  saveProjectDetails(): void {
    if (!this.selectedProject || !this.editableProject) {
      return;
    }

    this.selectedProject = { ...this.editableProject };
    this.isEditingProjectDetails = false;
  }

  revertProjectDetails(): void {
    if (!this.selectedProject) {
      return;
    }
    this.editableProject = { ...this.selectedProject };
    this.isEditingProjectDetails = false;
  }

  onDeleteProject(): void {
    if (!this.selectedProject) {
      return;
    }

    if (this.selectedProject.assignedUsers === 0) {
      // In a real app, call API then update list; for now just clear selection
      this.selectedProject = null;
      this.wbsList = [];
    }
  }

  onDeleteWbs(item: WbsItem): void {
    if (item.assignedEmployees === 0) {
      this.wbsList = this.wbsList.filter((w) => w.code !== item.code);
    }
  }
}
