import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ProjectService, CreateProjectPayload } from '../core/services/project.service';
import { UserService } from '../core/services/user.service';

@Component({
  selector: 'app-project-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './project-form.component.html',
})
export class ProjectFormComponent {
  form: FormGroup;
  submitting = false;
  snackbarVisible = false;
  snackbarMessage = '';
  snackbarType: 'success' | 'error' | 'info' = 'info';

  private b2bUnitId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private projectService: ProjectService,
    private userService: UserService,
    private router: Router,
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(150)]],
      code: ['', [Validators.required, Validators.maxLength(50)]],
      projectType: ['INTERNAL', [Validators.required, Validators.maxLength(100)]],
      supportTier: ['STANDARD'],
      incidentManagement: [false],
      taskManagement: [false],
      startDate: ['', [Validators.required]],
      endDate: ['', [Validators.required]],
      description: ['', [Validators.required, Validators.maxLength(500)]],
      clientName: ['', [Validators.required, Validators.maxLength(150)]],
      primaryContactEmail: ['', [Validators.required, Validators.email]],
      secondaryContactEmail: ['', [Validators.required, Validators.email]],
    });

    this.loadBusinessContext();
  }

  private loadBusinessContext(): void {
    this.userService.getMyBusiness().subscribe({
      next: (res) => {
        this.b2bUnitId = res.b2bUnitId;
      },
      error: () => {
        this.showSnackbar('Unable to load business context. Please try again later.', 'error');
      },
    });
  }

  get f(): any {
    return this.form.controls;
  }

  get isSupportType(): boolean {
    return this.form.value.projectType === 'SUPPORT';
  }

  onSubmit(): void {
    if (!this.b2bUnitId) {
      this.showSnackbar('Business context is not available. Please refresh and try again.', 'error');
      return;
    }

    this.form.markAllAsTouched();
    if (this.form.invalid) {
      this.showSnackbar('Please fix the validation errors in the form.', 'error');
      return;
    }

    const start = this.form.value.startDate as string;
    const end = this.form.value.endDate as string;
    if (start && end && start > end) {
      this.showSnackbar('End date must be on or after the start date.', 'error');
      return;
    }

    const payload: CreateProjectPayload = {
      b2bUnitId: this.b2bUnitId,
      name: this.form.value.name,
      code: this.form.value.code,
      projectType: this.form.value.projectType,
      startDate: this.form.value.startDate,
      endDate: this.form.value.endDate,
      description: this.form.value.description,
      client: {
        name: this.form.value.clientName,
        primaryContactEmail: this.form.value.primaryContactEmail,
        secondaryContactEmail: this.form.value.secondaryContactEmail,
      },
    };

    this.submitting = true;
    this.projectService.createProject(payload).subscribe({
      next: () => {
        this.submitting = false;
        this.showSnackbar('Project created successfully.', 'success');
        setTimeout(() => {
          this.router.navigate(['/projects']);
        }, 800);
      },
      error: () => {
        this.submitting = false;
        this.showSnackbar('Failed to create project. Please try again.', 'error');
      },
    });
  }

  onCancel(): void {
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
