
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DropdownModule } from 'primeng/dropdown';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { MessageService, ConfirmationService } from 'primeng/api';
import { UserService } from '../../../services/user.service';
import { User } from '../../../services/auth.service';

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    DropdownModule,
    ToastModule,
    ConfirmDialogModule,
    CardModule,
    TagModule
  ],
  providers: [MessageService, ConfirmationService],
  template: `
    <div class="admin-panel">
      <p-card header="User Management" class="admin-card">
        <p-table 
          [value]="users" 
          [loading]="loading"
          [paginator]="true"
          [rows]="10"
          [showCurrentPageReport]="true"
          currentPageReportTemplate="Showing {first} to {last} of {totalRecords} entries"
          responsiveLayout="scroll"
        >
          <ng-template pTemplate="header">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Company ID</th>
              <th>Department ID</th>
              <th>Actions</th>
            </tr>
          </ng-template>
          
          <ng-template pTemplate="body" let-user>
            <tr>
              <td>{{ user.first_name }} {{ user.last_name }}</td>
              <td>{{ user.email }}</td>
              <td>
                <p-dropdown
                  [options]="roles"
                  [(ngModel)]="user.role"
                  (onChange)="updateUserRole(user)"
                  optionLabel="label"
                  optionValue="value"
                  [style]="{'min-width':'120px'}"
                ></p-dropdown>
              </td>
              <td>
                <p-tag 
                  [severity]="user.is_active ? 'success' : 'danger'"
                  [value]="user.is_active ? 'Active' : 'Inactive'"
                ></p-tag>
              </td>
              <td>{{ user.company_id || 'N/A' }}</td>
              <td>{{ user.department_id || 'N/A' }}</td>
              <td>
                <div class="action-buttons">
                  <p-button
                    *ngIf="user.is_active"
                    icon="pi pi-lock"
                    severity="warning"
                    size="small"
                    (onClick)="toggleUserStatus(user, false)"
                    pTooltip="Deactivate User"
                  ></p-button>
                  <p-button
                    *ngIf="!user.is_active"
                    icon="pi pi-unlock"
                    severity="success" 
                    size="small"
                    (onClick)="toggleUserStatus(user, true)"
                    pTooltip="Activate User"
                  ></p-button>
                </div>
              </td>
            </tr>
          </ng-template>
          
          <ng-template pTemplate="emptymessage">
            <tr>
              <td colspan="7">No users found.</td>
            </tr>
          </ng-template>
        </p-table>
      </p-card>
      
      <p-toast></p-toast>
      <p-confirmDialog></p-confirmDialog>
    </div>
  `,
  styles: [`
    .admin-panel {
      padding: 2rem;
      background-color: #f8f9fa;
      min-height: 100vh;
    }
    .admin-card {
      width: 100%;
    }
    .action-buttons {
      display: flex;
      gap: 0.5rem;
    }
    :host ::ng-deep .p-datatable .p-datatable-tbody > tr > td {
      padding: 1rem 0.5rem;
    }
    :host ::ng-deep .p-dropdown {
      min-width: 120px;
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
    private messageService: MessageService,
    private confirmationService: ConfirmationService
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
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: response.message
          });
        }
      },
      error: (error) => {
        this.loading = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to load users'
        });
        console.error('Error loading users:', error);
      }
    });
  }

  updateUserRole(user: User): void {
    this.confirmationService.confirm({
      message: `Are you sure you want to change ${user.first_name} ${user.last_name}'s role to ${user.role}?`,
      header: 'Confirm Role Change',
      icon: 'pi pi-question-circle',
      accept: () => {
        this.userService.updateUserRole(user.id, user.role).subscribe({
          next: (response) => {
            if (response.success) {
              this.messageService.add({
                severity: 'success',
                summary: 'Success',
                detail: 'User role updated successfully'
              });
            } else {
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: response.message
              });
              this.loadUsers(); // Reload to reset the dropdown
            }
          },
          error: (error) => {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'Failed to update user role'
            });
            this.loadUsers(); // Reload to reset the dropdown
            console.error('Error updating user role:', error);
          }
        });
      },
      reject: () => {
        this.loadUsers(); // Reload to reset the dropdown
      }
    });
  }

  toggleUserStatus(user: User, newStatus: boolean): void {
    const action = newStatus ? 'activate' : 'deactivate';
    this.confirmationService.confirm({
      message: `Are you sure you want to ${action} ${user.first_name} ${user.last_name}?`,
      header: `Confirm ${action.charAt(0).toUpperCase() + action.slice(1)}`,
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.userService.updateUserStatus(user.id, newStatus).subscribe({
          next: (response) => {
            if (response.success) {
              user.is_active = newStatus;
              this.messageService.add({
                severity: 'success',
                summary: 'Success',
                detail: `User ${action}d successfully`
              });
            } else {
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: response.message
              });
            }
          },
          error: (error) => {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: `Failed to ${action} user`
            });
            console.error(`Error ${action}ing user:`, error);
          }
        });
      }
    });
  }
}
