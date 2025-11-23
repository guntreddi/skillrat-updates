import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { SidebarComponent } from './core/layout/sidebar/sidebar.component';
import { HeaderComponent } from './core/layout/header/header.component';
import { DashboardViewComponent } from './dashboard/dashboard-view.component';
import { ProjectsViewComponent } from './projects/projects-view.component';
import { HolidayCalendarsViewComponent } from './holiday-calendars-view/holiday-calendars-view.component';
import { ItsmViewComponent } from './itsm/itsm-view.component';
import { SkillmindViewComponent } from './skillmind-view/skillmind-view.component';
import { WbsViewComponent } from './wbs-view/wbs-view.component';
import { UsersViewComponent } from './users-view/users-view.component';
import { DepartmentsViewComponent } from './departments-view/departments-view.component';
import { EmployeesViewComponent } from './employees/employees-view.component';
import { LeavePoliciesViewComponent } from './leave-policies-view/leave-policies-view.component';
import { JobPlacementsViewComponent } from './job-placements-view/job-placements-view.component';
import { AttendanceSettingsViewComponent } from './attendance-settings-view/attendance-settings-view.component';
import { BandsViewComponent } from './bands-view/bands-view.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    SidebarComponent,
    HeaderComponent,
    DashboardViewComponent,
    ProjectsViewComponent,
    EmployeesViewComponent,
    LeavePoliciesViewComponent,
    AttendanceSettingsViewComponent,
    BandsViewComponent,
    ItsmViewComponent,
    SkillmindViewComponent,
    WbsViewComponent,
    UsersViewComponent,
    DepartmentsViewComponent,
    HolidayCalendarsViewComponent,
    JobPlacementsViewComponent,
  ],
  schemas: [NO_ERRORS_SCHEMA],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'skillrat';

  // When true, render a header-only layout without the left sidebar.
  // This is used for standalone windows opened from KPI cards (e.g. AI assistant).
  hideSidebar = false;
  isLandingRoute = false;

  constructor(private router: Router) {
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      const standalone = url.searchParams.get('standalone');
      this.hideSidebar = standalone === '1';
    }

    // Set initial layout based on current URL so landing/auth routes work on first load
    const initialUrl = this.router.url;
    this.isLandingRoute =
      initialUrl === '/' ||
      initialUrl === '' ||
      initialUrl.startsWith('/login') ||
      initialUrl.startsWith('/signup');

    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((event) => {
        const url = event.urlAfterRedirects || event.url;
        this.isLandingRoute =
          url === '/' ||
          url === '' ||
          url.startsWith('/login') ||
          url.startsWith('/signup');
      });
  }
}
