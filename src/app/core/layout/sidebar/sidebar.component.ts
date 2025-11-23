import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs/operators';
import { ViewModeService } from '../../services/view-mode.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html'
})
export class SidebarComponent {
  isProjectsOpen = false;
  isTimeAttendanceOpen = false;
  isUsersOpen = false;
  isIncidentsOpen = true;
  isAssetsOpen = false;
  isItsmRoute = false;
  isItecRoute = false;
  isEmployeeView = false;
  hasBusiness = true;

  constructor(private router: Router, private viewModeService: ViewModeService) {
    this.updateSpecialRoutes(this.router.url);

    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe((e) => {
        const url = (e as NavigationEnd).urlAfterRedirects;
        this.updateSpecialRoutes(url);
      });

    this.viewModeService.mode$.subscribe((mode) => {
      this.isEmployeeView = mode === 'employee';
    });
  }

  toggleProjects(): void {
    this.isProjectsOpen = !this.isProjectsOpen;
  }

  toggleTimeAttendance(): void {
    this.isTimeAttendanceOpen = !this.isTimeAttendanceOpen;
  }

  toggleUsers(): void {
    this.isUsersOpen = !this.isUsersOpen;
  }

  toggleAssets(): void {
    this.isAssetsOpen = !this.isAssetsOpen;
  }

  toggleIncidents(): void {
    this.isIncidentsOpen = !this.isIncidentsOpen;
  }

  private updateSpecialRoutes(url: string): void {
    this.isItsmRoute = url.startsWith('/itsm');
    this.isItecRoute = url.startsWith('/itec');
  }

  logout(): void {
    try {
      localStorage.removeItem('access_token');
    } catch {
      // ignore storage errors
    }

    this.router.navigate(['/login']);
  }
}
