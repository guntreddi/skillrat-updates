import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { WindowService } from '../core/services/window.service';
import { KpiCardComponent } from '../kpi-card/kpi-card.component';
import { ProjectService, ProjectResponse } from '../core/services/project.service';
import { CurrentProjectService } from '../core/services/current-project.service';

@Component({
  selector: 'app-dashboard-view',
  standalone: true,
  imports: [CommonModule, KpiCardComponent],
  templateUrl: './dashboard-view.component.html'
})
export class DashboardViewComponent implements OnInit {
  projects: ProjectResponse[] = [];
  snackbarVisible = false;
  snackbarMessage = '';
  snackbarType: 'success' | 'error' | 'info' = 'info';

  constructor(
    private windowService: WindowService,
    private projectService: ProjectService,
    private router: Router,
    private currentProjectService: CurrentProjectService,
  ) {}

  ngOnInit(): void {
    this.loadProjects();
  }

  private loadProjects(): void {
    this.projectService.getProjects(0, 5).subscribe({
      next: (res) => {
        this.projects = res.content || [];
      },
      error: () => {
        this.projects = [];
      },
    });
  }

  openSkillmindInNewWindow(): void {
    const origin = this.windowService.getOrigin();
    this.windowService.open(`${origin}/ai-assistant?standalone=1`, '_blank');
  }

  openItsmInNewWindow(): void {
    // Before navigating to ITSM, ensure at least one project exists
    this.projectService.getProjects(0, 1).subscribe({
      next: (res) => {
        const hasProjects = !!res && Array.isArray(res.content) && res.content.length > 0;
        if (!hasProjects) {
          this.showSnackbar('First create a project.', 'info');
          return;
        }

        // Prefer the globally selected project if available; fall back to first from API
        const current = this.currentProjectService.getCurrentProject();
        const effectiveProjectId = current?.id || res.content[0].id;

        const origin = this.windowService.getOrigin();
        const url = `${origin}/itsm?projectId=${encodeURIComponent(effectiveProjectId)}`;
        this.windowService.open(url, '_blank');
      },
      error: () => {
        this.showSnackbar('Unable to verify projects. Please try again later.', 'error');
      },
    });
  }

  openItecInNewWindow(): void {
    // Reuse the same current project logic as ITSM
    this.projectService.getProjects(0, 1).subscribe({
      next: (res) => {
        const hasProjects = !!res && Array.isArray(res.content) && res.content.length > 0;
        if (!hasProjects) {
          this.showSnackbar('First create a project.', 'info');
          return;
        }

        const current = this.currentProjectService.getCurrentProject();
        const effectiveProjectId = current?.id || res.content[0].id;

        const origin = this.windowService.getOrigin();
        const url = `${origin}/itec?projectId=${encodeURIComponent(effectiveProjectId)}`;
        this.windowService.open(url, '_blank');
      },
      error: () => {
        this.showSnackbar('Unable to verify projects. Please try again later.', 'error');
      },
    });
  }

  onCreateProject(): void {
    this.router.navigate(['/projects/new']);
  }

  onViewAllProjects(): void {
    this.router.navigate(['/projects']);
  }

  showSnackbar(message: string, type: 'success' | 'error' | 'info' = 'info'): void {
    this.snackbarMessage = message;
    this.snackbarType = type;
    this.snackbarVisible = true;
    setTimeout(() => {
      this.snackbarVisible = false;
    }, 3000);
  }
}
