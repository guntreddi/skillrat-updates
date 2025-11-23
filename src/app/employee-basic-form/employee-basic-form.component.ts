import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EmployeePayload, MeBusinessResponse, UserService } from '../core/services/user.service';

@Component({
  selector: 'app-employee-basic-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee-basic-form.component.html',
})
export class EmployeeBasicFormComponent {
  form: FormGroup;
  submitting = false;
  snackbarVisible = false;
  snackbarMessage = '';
  snackbarType: 'success' | 'error' | 'info' = 'info';

  private b2bUnitId: string | null = null;

  readonly employmentTypeOptions = [
    { label: 'FULL TIME', value: 'FULL_TIME' },
    { label: 'PART TIME', value: 'PART_TIME' },
    { label: 'CONTRACT', value: 'CONTRACT' },
    { label: 'INTERN', value: 'INTERN' },
    { label: 'CONSULTANT', value: 'CONSULTANT' },
  ];

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router,
  ) {
    this.form = this.fb.group({
      firstName: ['', [Validators.required, Validators.maxLength(100)]],
      lastName: ['', [Validators.required, Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email]],
      mobile: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[0-9]{10,15}$/),
        ],
      ],
      designation: ['', [Validators.required, Validators.maxLength(100)]],
      department: ['', [Validators.required, Validators.maxLength(100)]],
      employmentType: ['FULL_TIME', [Validators.required]],
      hireDate: ['', [Validators.required]],
      dateOfBirth: ['', [Validators.required]],
    });

    this.loadBusinessContext();
  }

  get f(): any {
    return this.form.controls;
  }

  private loadBusinessContext(): void {
    this.userService.getMyBusiness().subscribe({
      next: (res: MeBusinessResponse) => {
        this.b2bUnitId = res.b2bUnitId;
      },
      error: () => {
        this.showSnackbar('Unable to load business context. Please try again later.', 'error');
      },
    });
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

    const payload: EmployeePayload = {
      b2bUnitId: this.b2bUnitId,
      firstName: this.form.value.firstName,
      lastName: this.form.value.lastName,
      email: this.form.value.email,
      mobile: this.form.value.mobile,
      designation: this.form.value.designation,
      department: this.form.value.department,
      employmentType: this.form.value.employmentType,
      hireDate: this.form.value.hireDate,
      dateOfBirth: this.form.value.dateOfBirth,
    };

    this.submitting = true;
    this.userService.createEmployee(payload).subscribe({
      next: () => {
        this.submitting = false;
        this.showSnackbar('Employee created successfully.', 'success');
        setTimeout(() => {
          this.router.navigate(['/employees']);
        }, 800);
      },
      error: () => {
        this.submitting = false;
        this.showSnackbar('Failed to create employee. Please try again.', 'error');
      },
    });
  }

  onCancel(): void {
    this.router.navigate(['/employees']);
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
