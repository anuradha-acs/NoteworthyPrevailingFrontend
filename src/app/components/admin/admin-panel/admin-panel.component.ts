import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../../services/user.service';
import { User } from '../../../services/auth.service';
import { DashboardComponent } from '../../dashboard/dashboard.component';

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
    <app-dashboard>
      <div class="admin-panel-content">
        <h3>User Management</h3>
        <div class="users-table" *ngIf="!loading">
          <table class="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let user of users">
                <td>{{ user.first_name }} {{ user.last_name }}</td>
                <td>{{ user.email }}</td>
                <td>
                  <select [(ngModel)]="user.role" (change)="updateUserRole(user)">
                    <option *ngFor="let role of roles" [value]="role.value">
                      {{ role.label }}
                    </option>
                  </select>
                </td>
                <td>{{ user.is_active ? 'Active' : 'Inactive' }}</td>
                <td>
                  <button 
                    (click)="toggleUserStatus(user, !user.is_active)"
                    class="btn btn-sm"
                    [class.btn-warning]="user.is_active"
                    [class.btn-primary]="!user.is_active">
                    {{ user.is_active ? 'Deactivate' : 'Activate' }}
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div *ngIf="loading" class="text-center">
          Loading users...
        </div>
      </div>
    </app-dashboard>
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