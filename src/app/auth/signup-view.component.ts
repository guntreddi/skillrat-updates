import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-signup-view',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './signup-view.component.html',
})
export class SignupViewComponent {
  firstName = '';
  lastName = '';
  email = '';
  mobile = '';
  password = '';

  isSubmitting = false;

  constructor(private auth: AuthService, private router: Router) {}

  onSignup(): void {
    if (this.isSubmitting) {
      return;
    }

    this.isSubmitting = true;
    this.auth
      .signup({
        firstName: this.firstName,
        lastName: this.lastName,
        email: this.email,
        mobile: this.mobile,
        password: this.password,
      })
      .subscribe({
        next: () => {
          this.auth
            .login({
              emailOrMobile: this.email,
              password: this.password,
            })
            .subscribe({
              next: () => {
                this.isSubmitting = false;
                this.router.navigate(['/dashboard']);
              },
              error: (loginErr) => {
                this.isSubmitting = false;
                console.error('Auto-login after signup failed', loginErr);
              },
            });
        },
        error: (err) => {
          this.isSubmitting = false;
          console.error('Signup failed', err);
        },
      });
  }
}
