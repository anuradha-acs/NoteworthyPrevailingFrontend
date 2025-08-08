
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DepartmentService, Department } from '../../../services/department.service';
import { CompanyService, Company } from '../../../services/company.service';
import { DashboardComponent } from '../../dashboard/dashboard.component';

@Component({
  selector: 'app-department-list',
  standalone: true,
  imports: [CommonModule, FormsModule, DashboardComponent],
  template: `
    <app-dashboard>
      <div class="department-management">
        <h2>Department Management</h2>
        
        <div class="add-form" *ngIf="showForm">
          <h3>{{ editingDepartment ? 'Edit Department' : 'Add New Department' }}</h3>
          <form (ngSubmit)="saveDepartment()">
            <div class="form-group">
              <label>Name:</label>
              <input type="text" [(ngModel)]="currentDepartment.name" name="name" required>
            </div>
            <div class="form-group">
              <label>Description:</label>
              <textarea [(ngModel)]="currentDepartment.description" name="description" rows="3"></textarea>
            </div>
            <div class="form-group">
              <label>Company:</label>
              <select [(ngModel)]="currentDepartment.company_id" name="company_id" required>
                <option value="">Select Company</option>
                <option *ngFor="let company of companies" [value]="company.id">{{ company.name }}</option>
              </select>
            </div>
            <div class="form-actions">
              <button type="submit" class="btn btn-primary">{{ editingDepartment ? 'Update' : 'Add' }}</button>
              <button type="button" (click)="cancelForm()" class="btn btn-secondary">Cancel</button>
            </div>
          </form>
        </div>
        
        <div class="department-list">
          <div class="list-header">
            <h3>Departments</h3>
            <button (click)="showAddForm()" class="btn btn-primary">Add Department</button>
          </div>
          
          <table class="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Description</th>
                <th>Company</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let department of departments">
                <td>{{ department.name }}</td>
                <td>{{ department.description }}</td>
                <td>{{ department.company_name }}</td>
                <td>
                  <button (click)="editDepartment(department)" class="btn btn-sm btn-warning">Edit</button>
                  <button (click)="deleteDepartment(department.id!)" class="btn btn-sm btn-danger">Delete</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </app-dashboard>
  `,
  styles: [`
    .department-management {
      padding: 20px;
    }
    .add-form {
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
    .form-group input,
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
    .list-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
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
    .btn-warning { background-color: #ffc107; color: black; }
    .btn-danger { background-color: #dc3545; color: white; }
    .btn-sm { padding: 4px 8px; font-size: 12px; margin-right: 5px; }
  `]
})
export class DepartmentListComponent implements OnInit {
  departments: Department[] = [];
  companies: Company[] = [];
  currentDepartment: Department = { name: '', description: '', company_id: 0 };
  showForm = false;
  editingDepartment = false;

  constructor(
    private departmentService: DepartmentService,
    private companyService: CompanyService
  ) {}

  ngOnInit(): void {
    this.loadDepartments();
    this.loadCompanies();
  }

  loadDepartments(): void {
    this.departmentService.getDepartments().subscribe({
      next: (departments) => this.departments = departments,
      error: (error) => console.error('Error loading departments:', error)
    });
  }

  loadCompanies(): void {
    this.companyService.getCompanies().subscribe({
      next: (companies) => this.companies = companies,
      error: (error) => console.error('Error loading companies:', error)
    });
  }

  showAddForm(): void {
    this.currentDepartment = { name: '', description: '', company_id: 0 };
    this.editingDepartment = false;
    this.showForm = true;
  }

  editDepartment(department: Department): void {
    this.currentDepartment = { ...department };
    this.editingDepartment = true;
    this.showForm = true;
  }

  saveDepartment(): void {
    if (this.editingDepartment) {
      this.departmentService.updateDepartment(this.currentDepartment.id!, this.currentDepartment).subscribe({
        next: () => {
          this.loadDepartments();
          this.cancelForm();
        },
        error: (error) => console.error('Error updating department:', error)
      });
    } else {
      this.departmentService.createDepartment(this.currentDepartment).subscribe({
        next: () => {
          this.loadDepartments();
          this.cancelForm();
        },
        error: (error) => console.error('Error creating department:', error)
      });
    }
  }

  deleteDepartment(id: number): void {
    if (confirm('Are you sure you want to delete this department?')) {
      this.departmentService.deleteDepartment(id).subscribe({
        next: () => this.loadDepartments(),
        error: (error) => console.error('Error deleting department:', error)
      });
    }
  }

  cancelForm(): void {
    this.showForm = false;
    this.editingDepartment = false;
  }
}
