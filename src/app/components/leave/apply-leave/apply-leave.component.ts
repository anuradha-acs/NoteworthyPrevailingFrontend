
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LeaveService, LeaveType, LeaveRequest } from '../../../services/leave.service';
import { AuthService, User } from '../../../services/auth.service';
import { DashboardComponent } from '../../dashboard/dashboard.component';

@Component({
  selector: 'app-apply-leave',
  standalone: true,
  imports: [CommonModule, FormsModule, DashboardComponent],
  template: `
    <app-dashboard>
      <div class="apply-leave">
        <h2>Apply for Leave</h2>
        
        <div class="leave-form">
          <form (ngSubmit)="submitLeaveRequest()">
            <div class="form-group">
              <label>Leave Type:</label>
              <select [(ngModel)]="leaveRequest.leave_type_id" name="leave_type_id" required>
                <option value="">Select Leave Type</option>
                <option *ngFor="let type of leaveTypes" [value]="type.id">{{ type.name }}</option>
              </select>
            </div>
            
            <div class="form-group">
              <label>Start Date:</label>
              <input type="date" [(ngModel)]="leaveRequest.start_date" name="start_date" required>
            </div>
            
            <div class="form-group">
              <label>End Date:</label>
              <input type="date" [(ngModel)]="leaveRequest.end_date" name="end_date" required>
            </div>
            
            <div class="form-group">
              <label>Reason:</label>
              <textarea [(ngModel)]="leaveRequest.reason" name="reason" rows="4" required 
                        placeholder="Please provide a detailed reason for your leave request..."></textarea>
            </div>
            
            <div class="form-actions">
              <button type="submit" class="btn btn-primary" [disabled]="!isFormValid()">Submit Request</button>
              <button type="button" (click)="resetForm()" class="btn btn-secondary">Reset</button>
              <button type="button" (click)="goBack()" class="btn btn-outline">Cancel</button>
            </div>
          </form>
          
          <div *ngIf="successMessage" class="alert alert-success">
            {{ successMessage }}
          </div>
          
          <div *ngIf="errorMessage" class="alert alert-danger">
            {{ errorMessage }}
          </div>
        </div>
        
        <div class="leave-info">
          <h3>Leave Application Guidelines</h3>
          <ul>
            <li>Submit your leave request at least 2 days in advance</li>
            <li>Provide a clear and detailed reason for your leave</li>
            <li>Emergency leave requests should be communicated immediately via phone</li>
            <li>Check with your supervisor before applying for extended leave</li>
            <li>You will receive an email notification once your request is processed</li>
          </ul>
        </div>
      </div>
    </app-dashboard>
  `,
  styles: [`
    .apply-leave {
      padding: 20px;
      max-width: 800px;
    }
    .leave-form {
      background: white;
      padding: 30px;
      border-radius: 8px;
      margin-bottom: 30px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .form-group {
      margin-bottom: 20px;
    }
    .form-group label {
      display: block;
      margin-bottom: 8px;
      font-weight: bold;
      color: #333;
    }
    .form-group input,
    .form-group select,
    .form-group textarea {
      width: 100%;
      padding: 12px;
      border: 1px solid #ddd;
      border-radius: 6px;
      font-size: 14px;
      transition: border-color 0.3s;
    }
    .form-group input:focus,
    .form-group select:focus,
    .form-group textarea:focus {
      outline: none;
      border-color: #007bff;
      box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
    }
    .form-actions {
      display: flex;
      gap: 15px;
      margin-top: 30px;
    }
    .leave-info {
      background: white;
      padding: 25px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .leave-info h3 {
      margin-top: 0;
      color: #333;
      margin-bottom: 15px;
    }
    .leave-info ul {
      margin: 0;
      padding-left: 20px;
    }
    .leave-info li {
      margin-bottom: 8px;
      color: #666;
    }
    .btn {
      padding: 12px 24px;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      text-decoration: none;
      display: inline-block;
      font-size: 14px;
      font-weight: 500;
      transition: all 0.3s;
    }
    .btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    .btn-primary {
      background-color: #007bff;
      color: white;
    }
    .btn-primary:hover:not(:disabled) {
      background-color: #0056b3;
    }
    .btn-secondary {
      background-color: #6c757d;
      color: white;
    }
    .btn-secondary:hover {
      background-color: #545b62;
    }
    .btn-outline {
      background-color: transparent;
      color: #007bff;
      border: 1px solid #007bff;
    }
    .btn-outline:hover {
      background-color: #007bff;
      color: white;
    }
    .alert {
      padding: 15px;
      border-radius: 6px;
      margin-top: 20px;
    }
    .alert-success {
      background-color: #d4edda;
      border: 1px solid #c3e6cb;
      color: #155724;
    }
    .alert-danger {
      background-color: #f8d7da;
      border: 1px solid #f5c6cb;
      color: #721c24;
    }
  `]
})
export class ApplyLeaveComponent implements OnInit {
  leaveTypes: LeaveType[] = [];
  currentUser: User | null = null;
  successMessage = '';
  errorMessage = '';
  
  leaveRequest: LeaveRequest = {
    user_id: 0,
    leave_type_id: 0,
    start_date: '',
    end_date: '',
    reason: '',
    status: 'Pending'
  };

  constructor(
    private leaveService: LeaveService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      if (user) {
        this.leaveRequest.user_id = user.id;
      }
    });
    this.loadLeaveTypes();
  }

  loadLeaveTypes(): void {
    this.leaveService.getLeaveTypes().subscribe({
      next: (types) => this.leaveTypes = types,
      error: (error) => {
        console.error('Error loading leave types:', error);
        this.errorMessage = 'Failed to load leave types.';
      }
    });
  }

  isFormValid(): boolean {
    return !!(
      this.leaveRequest.leave_type_id &&
      this.leaveRequest.start_date &&
      this.leaveRequest.end_date &&
      this.leaveRequest.reason &&
      this.leaveRequest.reason.trim().length > 0
    );
  }

  submitLeaveRequest(): void {
    if (!this.isFormValid()) {
      this.errorMessage = 'Please fill in all required fields.';
      return;
    }

    if (new Date(this.leaveRequest.start_date) > new Date(this.leaveRequest.end_date)) {
      this.errorMessage = 'End date must be after start date.';
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';

    this.leaveService.createLeaveRequest(this.leaveRequest).subscribe({
      next: (response) => {
        this.successMessage = 'Leave request submitted successfully!';
        this.resetForm();
        setTimeout(() => {
          this.router.navigate(['/leave-requests']);
        }, 2000);
      },
      error: (error) => {
        console.error('Error submitting leave request:', error);
        this.errorMessage = 'Failed to submit leave request. Please try again.';
      }
    });
  }

  resetForm(): void {
    this.leaveRequest = {
      user_id: this.currentUser?.id || 0,
      leave_type_id: 0,
      start_date: '',
      end_date: '',
      reason: '',
      status: 'Pending'
    };
    this.errorMessage = '';
    this.successMessage = '';
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }
}
