
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LeaveService, LeaveRequest } from '../../../services/leave.service';
import { AuthService, User } from '../../../services/auth.service';
import { DashboardComponent } from '../../dashboard/dashboard.component';

@Component({
  selector: 'app-leave-list',
  standalone: true,
  imports: [CommonModule, FormsModule, DashboardComponent],
  template: `
    <app-dashboard>
      <div class="leave-management">
        <h2>Leave Requests</h2>
        
        <div class="filters" *ngIf="isHROrAdmin()">
          <div class="form-group">
            <label>Filter by Status:</label>
            <select [(ngModel)]="statusFilter" (change)="applyFilters()">
              <option value="">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>
        
        <div class="approval-form" *ngIf="showApprovalForm">
          <h3>{{ actionType }} Leave Request</h3>
          <form (ngSubmit)="submitApproval()">
            <div class="form-group">
              <label>Remarks:</label>
              <textarea [(ngModel)]="approvalRemarks" name="remarks" rows="3" placeholder="Add your remarks..."></textarea>
            </div>
            <div class="form-actions">
              <button type="submit" class="btn" [class.btn-success]="actionType === 'Approve'" [class.btn-danger]="actionType === 'Reject'">
                {{ actionType }}
              </button>
              <button type="button" (click)="cancelApproval()" class="btn btn-secondary">Cancel</button>
            </div>
          </form>
        </div>
        
        <div class="leave-list">
          <table class="data-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Leave Type</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Days</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Applied Date</th>
                <th *ngIf="isHROrAdmin()">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let request of filteredRequests">
                <td>{{ request.username || 'N/A' }}</td>
                <td>{{ request.leave_type_name || 'N/A' }}</td>
                <td>{{ request.start_date }}</td>
                <td>{{ request.end_date }}</td>
                <td>{{ calculateDays(request.start_date, request.end_date) }}</td>
                <td>{{ request.reason }}</td>
                <td>
                  <span class="status-badge" 
                        [class.status-pending]="request.status === 'Pending'"
                        [class.status-approved]="request.status === 'Approved'"
                        [class.status-rejected]="request.status === 'Rejected'">
                    {{ request.status }}
                  </span>
                </td>
                <td>{{ formatDate(request.created_at) }}</td>
                <td *ngIf="isHROrAdmin()">
                  <button *ngIf="request.status === 'Pending'" 
                          (click)="approveRequest(request)" 
                          class="btn btn-sm btn-success">Approve</button>
                  <button *ngIf="request.status === 'Pending'" 
                          (click)="rejectRequest(request)" 
                          class="btn btn-sm btn-danger">Reject</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </app-dashboard>
  `,
  styles: [`
    .leave-management {
      padding: 20px;
    }
    .filters {
      background: white;
      padding: 20px;
      border-radius: 8px;
      margin-bottom: 20px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .approval-form {
      background: white;
      padding: 20px;
      border-radius: 8px;
      margin-bottom: 20px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .form-group {
      margin-bottom: 15px;
    }
    .form-group label {
      display: block;
      margin-bottom: 5px;
      font-weight: bold;
    }
    .form-group select,
    .form-group textarea {
      width: 100%;
      padding: 8px;
      border: 1px solid #ddd;
      border-radius: 4px;
    }
    .form-actions {
      display: flex;
      gap: 10px;
    }
    .data-table {
      width: 100%;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      border-collapse: collapse;
    }
    .data-table th,
    .data-table td {
      padding: 12px;
      text-align: left;
      border-bottom: 1px solid #ddd;
    }
    .data-table th {
      background-color: #f8f9fa;
      font-weight: bold;
    }
    .status-badge {
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: bold;
      text-transform: uppercase;
    }
    .status-pending {
      background-color: #fff3cd;
      color: #856404;
    }
    .status-approved {
      background-color: #d4edda;
      color: #155724;
    }
    .status-rejected {
      background-color: #f8d7da;
      color: #721c24;
    }
    .btn {
      padding: 8px 16px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      text-decoration: none;
      display: inline-block;
    }
    .btn-primary { background-color: #007bff; color: white; }
    .btn-secondary { background-color: #6c757d; color: white; }
    .btn-success { background-color: #28a745; color: white; }
    .btn-danger { background-color: #dc3545; color: white; }
    .btn-sm { padding: 4px 8px; font-size: 12px; margin-right: 5px; }
  `]
})
export class LeaveListComponent implements OnInit {
  leaveRequests: LeaveRequest[] = [];
  filteredRequests: LeaveRequest[] = [];
  currentUser: User | null = null;
  statusFilter = '';
  showApprovalForm = false;
  selectedRequest: LeaveRequest | null = null;
  actionType = '';
  approvalRemarks = '';

  constructor(
    private leaveService: LeaveService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
    this.loadLeaveRequests();
  }

  loadLeaveRequests(): void {
    this.leaveService.getLeaveRequests().subscribe({
      next: (requests) => {
        this.leaveRequests = requests;
        this.applyFilters();
      },
      error: (error) => console.error('Error loading leave requests:', error)
    });
  }

  applyFilters(): void {
    this.filteredRequests = this.leaveRequests;
    
    if (this.statusFilter) {
      this.filteredRequests = this.filteredRequests.filter(
        request => request.status === this.statusFilter
      );
    }
    
    // If employee, show only their requests
    if (this.currentUser?.role === 'Employee') {
      this.filteredRequests = this.filteredRequests.filter(
        request => request.user_id === this.currentUser?.id
      );
    }
  }

  isHROrAdmin(): boolean {
    return this.currentUser?.role === 'HR' || this.currentUser?.role === 'Admin';
  }

  approveRequest(request: LeaveRequest): void {
    this.selectedRequest = request;
    this.actionType = 'Approve';
    this.showApprovalForm = true;
  }

  rejectRequest(request: LeaveRequest): void {
    this.selectedRequest = request;
    this.actionType = 'Reject';
    this.showApprovalForm = true;
  }

  submitApproval(): void {
    if (!this.selectedRequest) return;

    const action = this.actionType === 'Approve' ? 
      this.leaveService.approveLeaveRequest(this.selectedRequest.id!, this.approvalRemarks) :
      this.leaveService.rejectLeaveRequest(this.selectedRequest.id!, this.approvalRemarks);

    action.subscribe({
      next: () => {
        this.loadLeaveRequests();
        this.cancelApproval();
      },
      error: (error) => console.error(`Error ${this.actionType.toLowerCase()}ing request:`, error)
    });
  }

  cancelApproval(): void {
    this.showApprovalForm = false;
    this.selectedRequest = null;
    this.approvalRemarks = '';
    this.actionType = '';
  }

  calculateDays(startDate: string, endDate: string): number {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  }

  formatDate(dateString: string | undefined): string {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString();
  }
}
