import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminUserResponse, MeBusinessResponse, UserService } from '../core/services/user.service';

interface UserSummary {
  id: string;
  indexLabel: string;
  name: string;
  username: string;
  email: string;
  mobile: string;
}

@Component({
  selector: 'app-users-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users-view.component.html',
})
export class UsersViewComponent implements OnInit {
  searchTerm = '';

  pageSize = 8;
  currentPage = 1;

  users: UserSummary[] = [];
  totalElements = 0;

  isLoading = false;
  isError = false;

  private b2bUnitId: string | null = null;

  constructor(
    private userService: UserService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadBusinessContext();
  }

  private loadBusinessContext(): void {
    this.isLoading = true;
    this.isError = false;
    this.userService.getMyBusiness().subscribe({
      next: (res: MeBusinessResponse) => {
        this.b2bUnitId = res.b2bUnitId;
        this.loadUsers();
      },
      error: () => {
        this.isLoading = false;
        this.isError = true;
      },
    });
  }

  private loadUsers(): void {
    if (!this.b2bUnitId) {
      this.isLoading = false;
      this.isError = true;
      return;
    }

    this.isLoading = true;
    this.isError = false;

    const page = this.currentPage - 1;
    const size = this.pageSize;
    const term = this.searchTerm.trim();

    this.userService.getAdminUsers(this.b2bUnitId, page, size, term || undefined).subscribe({
      next: (res) => {
        this.totalElements = res.totalElements;
        this.users = (res.content || []).map((u: AdminUserResponse, index: number) => ({
          id: u.id,
          indexLabel: `USER-${index + 1 + page * size}`,
          name: `${u.firstName || ''} ${u.lastName || ''}`.trim() || u.email || u.username,
          username: u.username,
          email: u.email,
          mobile: u.mobile,
        }));
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        this.isError = true;
      },
    });
  }

  get totalPages(): number {
    const total = this.totalElements;
    return total === 0 ? 1 : Math.ceil(total / this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) {
      return;
    }
    this.currentPage = page;
    this.loadUsers();
  }

  goToPreviousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadUsers();
    }
  }

  goToNextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadUsers();
    }
  }

  onAddUser(): void {
    this.router.navigate(['/users/new']);
  }

  onSearchChanged(): void {
    this.currentPage = 1;
    this.loadUsers();
  }

  onEditUser(user: UserSummary): void {
    this.router.navigate(['/users', user.id, 'edit']);
  }

  onDeleteUser(user: UserSummary): void {
    if (!confirm(`Are you sure you want to delete user ${user.name || user.username}?`)) {
      return;
    }

    this.isLoading = true;
    this.userService.deleteAdminUser(user.id).subscribe({
      next: () => {
        this.loadUsers();
      },
      error: () => {
        this.isLoading = false;
        this.isError = true;
      },
    });
  }
}
