import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile-view.component.html',
})
export class ProfileViewComponent {
  constructor(private router: Router) {}

  logout(): void {
    // Placeholder: just route to landing/dashboard; extend with auth later.
    this.router.navigate(['/']);
  }
}
