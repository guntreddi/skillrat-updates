import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLinkActive, RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { IncidentService, IncidentResponse } from '../core/services/incident.service';
import { CurrentProjectService } from '../core/services/current-project.service';

@Component({
  selector: 'app-itsm-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './itsm-dashboard.component.html',
})
export class ItsmDashboardComponent implements OnInit, OnDestroy {
  incidents: IncidentResponse[] = [];
  isLoading = false;
  isError = false;

  priorityFilter: 'ALL' | 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' = 'ALL';
  searchTerm = '';

  snackbarVisible = false;
  snackbarMessage = '';
  snackbarType: 'success' | 'error' | 'info' = 'info';

  private projectSub?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private incidentService: IncidentService,
    private currentProjectService: CurrentProjectService,
  ) {}

  ngOnInit(): void {
    // 1) React to current project changes while on this page
    this.projectSub = this.currentProjectService.currentProject$.subscribe((project) => {
      if (project && project.id) {
        this.loadIncidents(project.id);
      }
    });

    // 2) If route has projectId query param, use it as initial project context
    const routeProjectId = this.route.snapshot.queryParamMap.get('projectId');
    if (routeProjectId) {
      this.loadIncidents(routeProjectId);
    }
  }

  ngOnDestroy(): void {
    if (this.projectSub) {
      this.projectSub.unsubscribe();
    }
  }

  get filteredIncidents(): IncidentResponse[] {
    return this.incidents.filter((inc) => {
      const matchesPriority =
        this.priorityFilter === 'ALL' || inc.priority === this.priorityFilter;

      const term = this.searchTerm.toLowerCase().trim();
      if (!term) {
        return matchesPriority;
      }

      const haystack = `${inc.incidentNumber} ${inc.title} ${inc.shortDescription}`.toLowerCase();
      const matchesSearch = haystack.includes(term);
      return matchesPriority && matchesSearch;
    });
  }

  setPriorityFilter(filter: 'ALL' | 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'): void {
    this.priorityFilter = filter;
  }

  onSearchChanged(value: any): void {
    this.searchTerm = (value ?? '').toString();
  }

  private loadIncidents(projectId: string): void {
    const safeId = (projectId || '').trim();
    if (!safeId) {
      this.incidents = [];
      return;
    }

    this.isLoading = true;
    this.isError = false;

    this.incidentService.getIncidentsByProject(safeId, 0, 20).subscribe({
      next: (res) => {
        this.incidents = Array.isArray(res.content) ? res.content : [];
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        this.isError = true;
        this.incidents = [];
        this.showSnackbar('Unable to load incidents. Please try again.', 'error');
      },
    });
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
