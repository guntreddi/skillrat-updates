import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import { ThemeService } from '../../services/theme.service';
import { ViewModeService, ViewMode } from '../../services/view-mode.service';
import { ProjectService, ProjectResponse } from '../../services/project.service';
import { CurrentProjectService } from '../../services/current-project.service';
import { UserService, MeUserResponse } from '../../services/user.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html'
})
export class HeaderComponent implements OnInit {
  isProjectsDropdownOpen = false;

  projects: ProjectResponse[] = [];
  selectedProject: ProjectResponse | null = null;

  viewMode: ViewMode = 'admin';
  isAiAssistantRoute = false;
  isItsmRoute = false;
  isItecRoute = false;

  userDisplayName = '';
  userPrimaryRole = '';

  constructor(
    private theme: ThemeService,
    private router: Router,
    private viewModeService: ViewModeService,
    private projectService: ProjectService,
    private currentProjectService: CurrentProjectService,
    private userService: UserService,
  ) {
    this.updateRouteFlags(this.router.url);

    this.router.events.subscribe((e) => {
      if (e instanceof NavigationEnd) {
        this.updateRouteFlags(e.urlAfterRedirects);
      }
    });

    this.viewModeService.mode$.subscribe((mode) => {
      this.viewMode = mode;
    });
  }

  ngOnInit(): void {
    this.loadProjectsForHeader();
    this.loadUserProfile();
  }

  private loadProjectsForHeader(): void {
    // Load a reasonable number of projects for the header dropdown
    this.projectService.getProjects(0, 50).subscribe({
      next: (res) => {
        const items = res && Array.isArray(res.content) ? res.content : [];
        this.projects = items;
        this.selectedProject = items.length > 0 ? items[0] : null;

        // Set global current project so other parts of the app (e.g., ITSM) can react
        this.currentProjectService.setCurrentProject(this.selectedProject);

        if (items.length === 0) {
          this.isProjectsDropdownOpen = false;
        }
      },
      error: () => {
        this.projects = [];
        this.selectedProject = null;
        this.isProjectsDropdownOpen = false;
        this.currentProjectService.setCurrentProject(null);
      },
    });
  }

  toggleTheme(): void {
    this.theme.toggleTheme();
  }

  toggleProjectsDropdown(): void {
    if (!this.projects || this.projects.length === 0) {
      this.isProjectsDropdownOpen = false;
      return;
    }
    this.isProjectsDropdownOpen = !this.isProjectsDropdownOpen;
  }

  onSelectProject(project: ProjectResponse): void {
    this.selectedProject = project;
    this.isProjectsDropdownOpen = false;
    this.currentProjectService.setCurrentProject(project);
  }

  goToProfile(): void {
    this.router.navigate(['/profile']);
  }

  toggleViewMode(): void {
    this.viewModeService.toggle();
  }

  private updateRouteFlags(url: string): void {
    this.isAiAssistantRoute = url.startsWith('/ai-assistant');
    this.isItsmRoute = url.startsWith('/itsm');
    this.isItecRoute = url.startsWith('/itec');
  }

  private loadUserProfile(): void {
    this.userService.getMe().subscribe({
      next: (res: MeUserResponse) => {
        const firstName = (res?.firstName || '').trim();
        const lastName = (res?.lastName || '').trim();
        const fullName = [firstName, lastName].filter(Boolean).join(' ');
        this.userDisplayName = fullName || res?.email || 'User';
        this.userPrimaryRole = (res?.roles && res.roles.length > 0) ? res.roles[0] : '';
      },
      error: () => {
        this.userDisplayName = 'User';
        this.userPrimaryRole = '';
      },
    });
  }
}
