import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeePayload, EmployeeResponse, MeBusinessResponse, UserService } from '../core/services/user.service';

@Component({
  selector: 'app-employees-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employees-form.component.html',
})
export class EmployeesFormComponent implements OnInit {
  form: FormGroup;
  submitting = false;
  snackbarVisible = false;
  snackbarMessage = '';
  snackbarType: 'success' | 'error' | 'info' = 'info';

  // Controls whether the Basic Information section is in edit mode.
  isEditingBasicInfo = false;

  private b2bUnitId: string | null = null;
  private editingEmployeeId: string | null = null;

  readonly employmentTypeOptions = [
    { label: 'FULL TIME', value: 'FULL_TIME' },
    { label: 'PART TIME', value: 'PART_TIME' },
    { label: 'CONTRACT', value: 'CONTRACT' },
    { label: 'INTERN', value: 'INTERN' },
    { label: 'CONSULTANT', value: 'CONSULTANT' },
  ];

  get isEditMode(): boolean {
    return !!this.editingEmployeeId;
  }

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router,
    private route: ActivatedRoute,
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
  }

  ngOnInit(): void {
    this.loadBusinessContext();

    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id) {
        this.editingEmployeeId = id;
        this.loadEmployeeForEdit(id);
      }
    });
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

  private loadEmployeeForEdit(id: string): void {
    this.userService.getEmployeeById(id).subscribe({
      next: (emp: EmployeeResponse) => {
        this.form.patchValue({
          firstName: emp.firstName,
          lastName: emp.lastName,
          email: emp.email,
          mobile: emp.mobile,
          designation: emp.designation,
          department: emp.department,
          employmentType: emp.employmentType,
          hireDate: emp.hireDate,
          dateOfBirth: emp.dateOfBirth || '',
        });
      },
      error: () => {
        this.showSnackbar('Unable to load employee details. Please try again later.', 'error');
      },
    });
  }

  get f(): any {
    return this.form.controls;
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
    const request$ = this.isEditMode && this.editingEmployeeId
      ? this.userService.updateEmployee(this.editingEmployeeId, payload)
      : this.userService.createEmployee(payload);

    request$.subscribe({
      next: () => {
        this.submitting = false;
        this.showSnackbar(this.isEditMode ? 'Employee updated successfully.' : 'Employee created successfully.', 'success');
        setTimeout(() => {
          this.router.navigate(['/employees']);
        }, 800);
      },
      error: () => {
        this.submitting = false;
        this.showSnackbar(this.isEditMode ? 'Failed to update employee. Please try again.' : 'Failed to create employee. Please try again.', 'error');
      },
    });
  }

  onCancel(): void {
    this.router.navigate(['/employees']);
  }

  onDelete(): void {
    if (!this.editingEmployeeId) {
      return;
    }

    if (!confirm('Are you sure you want to delete this employee?')) {
      return;
    }

    this.submitting = true;
    this.userService.deleteEmployee(this.editingEmployeeId).subscribe({
      next: () => {
        this.submitting = false;
        this.showSnackbar('Employee deleted successfully.', 'success');
        setTimeout(() => {
          this.router.navigate(['/employees']);
        }, 800);
      },
      error: () => {
        this.submitting = false;
        this.showSnackbar('Failed to delete employee. Please try again.', 'error');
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

  toggleBasicInfoEdit(): void {
    this.isEditingBasicInfo = !this.isEditingBasicInfo;
  }
}
