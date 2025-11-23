import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface WbsItem {
  code: string;
  validFrom: string;
  validTo: string;
  scope: string;
  assignedEmployees: number;
}

export interface ProjectDetails {
  id?: string;
  createdDate?: string;
  updatedDate?: string;
  createdBy?: string;
  updatedBy?: string;
  tenantId?: string;
  b2bUnitId?: string;
  holidayCalendarId?: string | null;
  code: string;
  name: string;
  status: string;
  priority: string;
  projectType?: string;
  startDate: string;
  endDate: string;
  description: string;
  assignedUsers: number;
  clientName?: string;
  clientPrimaryContactEmail?: string;
  clientSecondaryContactEmail?: string;
  membersCount?: number;
}

@Component({
  selector: 'app-project-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project-details.component.html',
})
export class ProjectDetailsComponent {
  @Input() project!: ProjectDetails;
  @Input() wbsList: WbsItem[] = [];

  @Output() deleteProject = new EventEmitter<void>();
  @Output() deleteWbs = new EventEmitter<WbsItem>();

  canDeleteProject(): boolean {
    return this.project && this.project.assignedUsers === 0;
  }

  canDeleteWbs(item: WbsItem): boolean {
    return item.assignedEmployees === 0;
  }

  onDeleteProject(): void {
    if (this.canDeleteProject()) {
      this.deleteProject.emit();
    }
  }

  onDeleteWbs(item: WbsItem): void {
    if (this.canDeleteWbs(item)) {
      this.deleteWbs.emit(item);
    }
  }
}
