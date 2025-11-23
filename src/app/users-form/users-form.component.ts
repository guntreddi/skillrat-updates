import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminUserPayload, AdminUserResponse, MeBusinessResponse, UserService } from '../core/services/user.service';

@Component({
  selector: 'app-users-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './users-form.component.html',
})
export class UsersFormComponent implements OnInit {
  form: FormGroup;
  submitting = false;
  snackbarVisible = false;
  snackbarMessage = '';
  snackbarType: 'success' | 'error' | 'info' = 'info';

  private b2bUnitId: string | null = null;
  private editingUserId: string | null = null;

  get isEditMode(): boolean {
    return !!this.editingUserId;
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
    });
  }

  ngOnInit(): void {
    this.loadBusinessContext();
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id) {
        this.editingUserId = id;
        this.loadUserForEdit(id);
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

  private loadUserForEdit(id: string): void {
    this.userService.getAdminUserById(id).subscribe({
      next: (user: AdminUserResponse) => {
        this.form.patchValue({
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          mobile: user.mobile,
        });
      },
      error: () => {
        this.showSnackbar('Unable to load user details. Please try again later.', 'error');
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

    const payload: AdminUserPayload = {
      b2bUnitId: this.b2bUnitId,
      firstName: this.form.value.firstName,
      lastName: this.form.value.lastName,
      email: this.form.value.email,
      mobile: this.form.value.mobile,
    };

    this.submitting = true;
    const request$ = this.isEditMode && this.editingUserId
      ? this.userService.updateAdminUser(this.editingUserId, payload)
      : this.userService.createAdminUser(payload);

    request$.subscribe({
      next: () => {
        this.submitting = false;
        this.showSnackbar(this.isEditMode ? 'User updated successfully.' : 'User created successfully.', 'success');
        setTimeout(() => {
          this.router.navigate(['/users']);
        }, 800);
      },
      error: () => {
        this.submitting = false;
        this.showSnackbar(this.isEditMode ? 'Failed to update user. Please try again.' : 'Failed to create user. Please try again.', 'error');
      },
    });
  }

  onCancel(): void {
    this.router.navigate(['/users']);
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
