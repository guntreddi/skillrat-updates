import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from './auth.service';
import { UserService } from '../core/services/user.service';

@Component({
  selector: 'app-login-view',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login-view.component.html',
})
export class LoginViewComponent implements OnInit {
  email = '';
  password = '';
  isSubmitting = false;

  constructor(
    private auth: AuthService,
    private router: Router,
    private userService: UserService,
  ) {}

  ngOnInit(): void {
    if (typeof window === 'undefined') {
      return;
    }

    const token = window.localStorage.getItem('access_token');
    if (!token) {
      return;
    }

    this.userService.getMyBusiness().subscribe({
      next: () => {
        // Token is valid and business details are accessible; go straight to dashboard.
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        if (err?.status === 401) {
          try {
            window.localStorage.removeItem('access_token');
          } catch {}
        }
        // Stay on login screen in all error cases.
      },
    });
  }

  onLogin(): void {
    if (this.isSubmitting) {
      return;
    }

    this.isSubmitting = true;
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
        error: (err) => {
          this.isSubmitting = false;
          console.error('Login failed', err);
        },
      });
  }
}
