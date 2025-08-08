import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../../services/user.service';
import { User } from '../../../services/auth.service';
import { DashboardComponent } from '../dashboard/dashboard.component';

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    DashboardComponent
  ],
  providers: [],
  template: `
    <div class="admin-panel">
      <app-dashboard></app-dashboard> 
    </div>
  `,
  styles: [`
    .admin-panel {
      padding: 2rem;
      background-color: #f8f9fa;
      min-height: 100vh;
    }
  `]
})
export class AdminPanelComponent implements OnInit {
  users: User[] = [];
  loading = false;

  roles = [
    { label: 'Employee', value: 'Employee' },
    { label: 'HR', value: 'HR' },
    { label: 'Manager', value: 'Manager' },
    { label: 'Admin', value: 'Admin' }
  ];

  constructor(
    private userService: UserService,
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.userService.getAllUsers().subscribe({
      next: (response) => {
        this.loading = false;
        if (response.success) {
          this.users = response.users;
        } else {
          console.error('Error loading users:', response.message);
        }
      },
      error: (error) => {
        this.loading = false;
        console.error('Error loading users:', error);
      }
    });
  }

  updateUserRole(user: User): void {
    // Placeholder for role update logic
    console.log('Updating user role:', user);
  }

  toggleUserStatus(user: User, newStatus: boolean): void {
    // Placeholder for status toggle logic
    console.log(`Toggling user status for ${user.first_name}:`, newStatus);
  }
}