import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IncidentService, CreateIncidentPayload } from '../core/services/incident.service';
import { CurrentProjectService } from '../core/services/current-project.service';

@Component({
  selector: 'app-itsm-new',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './itsm-new.component.html',
})
export class ItsmNewComponent {
  submitting = false;
  snackbarVisible = false;
  snackbarMessage = '';
  snackbarType: 'success' | 'error' | 'info' = 'info';

  // Form model aligned with real API payload
  newIncident: {
    title: string;
    shortDescription: string;
    urgency: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
    impact: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
    category: string;
    subCategory: string;
  } = {
    title: '',
    shortDescription: '',
    urgency: 'LOW',
    impact: 'LOW',
    category: 'APPLICATION',
    subCategory: 'UI',
  };

  readonly urgencyOptions: Array<'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'> = [
    'CRITICAL',
    'HIGH',
    'MEDIUM',
    'LOW',
  ];

  readonly impactOptions: Array<'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'> = [
    'CRITICAL',
    'HIGH',
    'MEDIUM',
    'LOW',
  ];

  readonly categoryOptions: string[] = ['APPLICATION', 'INFRASTRUCTURE'];

  subCategoryOptions: string[] = ['UI', 'API', 'DATABASE'];

  constructor(
    private router: Router,
    private incidentService: IncidentService,
    private currentProjectService: CurrentProjectService,
  ) {}

  onNewIncidentCategoryChange(category: string): void {
    this.newIncident.category = category;
    if (category === 'APPLICATION') {
      this.subCategoryOptions = ['UI', 'API', 'BACKEND'];
    } else {
      this.subCategoryOptions = ['NETWORK', 'STORAGE', 'SECURITY'];
    }
    this.newIncident.subCategory = this.subCategoryOptions[0];
  }

  submitNewIncident(): void {
    const currentProject = this.currentProjectService.getCurrentProject();
    const projectId = currentProject?.id;

    if (!projectId) {
      this.showSnackbar('Please select a project in the header before creating an incident.', 'error');
      return;
    }

    if (!this.newIncident.title.trim() || !this.newIncident.shortDescription.trim()) {
      this.showSnackbar('Title and description are required.', 'error');
      return;
    }

    const payload: CreateIncidentPayload = {
      title: this.newIncident.title.trim(),
      shortDescription: this.newIncident.shortDescription.trim(),
      urgency: this.newIncident.urgency,
      impact: this.newIncident.impact,
      category: this.newIncident.category,
      subCategory: this.newIncident.subCategory,
    };

    this.submitting = true;
    this.incidentService.createIncident(projectId, payload).subscribe({
      next: () => {
        this.submitting = false;
        this.showSnackbar('Incident created successfully.', 'success');
        setTimeout(() => {
          this.router.navigate(['/itsm']);
        }, 800);
      },
      error: () => {
        this.submitting = false;
        this.showSnackbar('Failed to create incident. Please try again.', 'error');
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

  onCancel(): void {
    this.router.navigate(['/itsm']);
  }
}
