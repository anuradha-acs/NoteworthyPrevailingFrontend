
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService, Employee } from '../../../services/employee.service';
import { CompanyService, Company } from '../../../services/company.service';
import { DepartmentService, Department } from '../../../services/department.service';
import { DashboardComponent } from '../../dashboard/dashboard.component';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, FormsModule, DashboardComponent],
  template: `
    <app-dashboard>
      <div class="employee-management">
        <h2>Employee Management</h2>
        
        <div class="add-form" *ngIf="showForm">
          <h3>{{ editingEmployee ? 'Edit Employee' : 'Add New Employee' }}</h3>
          <form (ngSubmit)="saveEmployee()">
            <div class="form-group">
              <label>Username:</label>
              <input type="text" [(ngModel)]="currentEmployee.username" name="username" required>
            </div>
            <div class="form-group">
              <label>Email:</label>
              <input type="email" [(ngModel)]="currentEmployee.email" name="email" required>
            </div>
            <div class="form-group" *ngIf="!editingEmployee">
              <label>Password:</label>
              <input type="password" [(ngModel)]="currentEmployee.password" name="password" required>
            </div>
            <div class="form-group">
              <label>Role:</label>
              <select [(ngModel)]="currentEmployee.role" name="role" required>
                <option value="">Select Role</option>
                <option value="Admin">Admin</option>
                <option value="HR">HR</option>
                <option value="Employee">Employee</option>
              </select>
            </div>
            <div class="form-group">
              <label>Company:</label>
              <select [(ngModel)]="currentEmployee.company_id" name="company_id" required (change)="onCompanyChange()">
                <option value="">Select Company</option>
                <option *ngFor="let company of companies" [value]="company.id">{{ company.name }}</option>
              </select>
            </div>
            <div class="form-group">
              <label>Department:</label>
              <select [(ngModel)]="currentEmployee.department_id" name="department_id" required>
                <option value="">Select Department</option>
                <option *ngFor="let department of filteredDepartments" [value]="department.id">{{ department.name }}</option>
              </select>
            </div>
            <div class="form-actions">
              <button type="submit" class="btn btn-primary">{{ editingEmployee ? 'Update' : 'Add' }}</button>
              <button type="button" (click)="cancelForm()" class="btn btn-secondary">Cancel</button>
            </div>
          </form>
        </div>
        
        <div class="employee-list">
          <div class="list-header">
            <h3>Employees</h3>
            <button (click)="showAddForm()" class="btn btn-primary">Add Employee</button>
          </div>
          
          <table class="data-table">
            <thead>
              <tr>
                <th>Username</th>
                <th>Email</th>
                <th>Role</th>
                <th>Company</th>
                <th>Department</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let employee of employees">
                <td>{{ employee.username }}</td>
                <td>{{ employee.email }}</td>
                <td>{{ employee.role }}</td>
                <td>{{ employee.company_name }}</td>
                <td>{{ employee.department_name }}</td>
                <td>
                  <button (click)="editEmployee(employee)" class="btn btn-sm btn-warning">Edit</button>
                  <button (click)="deleteEmployee(employee.id!)" class="btn btn-sm btn-danger">Delete</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </app-dashboard>
  `,
  styles: [`
    .employee-management {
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
    .form-group select {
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
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];
  companies: Company[] = [];
  departments: Department[] = [];
  filteredDepartments: Department[] = [];
  currentEmployee: Employee = {
    username: '',
    email: '',
    password: '',
    role: '',
    company_id: 0,
    department_id: 0
  };
  showForm = false;
  editingEmployee = false;

  constructor(
    private employeeService: EmployeeService,
    private companyService: CompanyService,
    private departmentService: DepartmentService
  ) {}

  ngOnInit(): void {
    this.loadEmployees();
    this.loadCompanies();
    this.loadDepartments();
  }

  loadEmployees(): void {
    this.employeeService.getEmployees().subscribe({
      next: (employees) => this.employees = employees,
      error: (error) => console.error('Error loading employees:', error)
    });
  }

  loadCompanies(): void {
    this.companyService.getCompanies().subscribe({
      next: (companies) => this.companies = companies,
      error: (error) => console.error('Error loading companies:', error)
    });
  }

  loadDepartments(): void {
    this.departmentService.getDepartments().subscribe({
      next: (departments) => {
        this.departments = departments;
        this.filteredDepartments = departments;
      },
      error: (error) => console.error('Error loading departments:', error)
    });
  }

  onCompanyChange(): void {
    this.filteredDepartments = this.departments.filter(
      dept => dept.company_id === this.currentEmployee.company_id
    );
    this.currentEmployee.department_id = 0;
  }

  showAddForm(): void {
    this.currentEmployee = {
      username: '',
      email: '',
      password: '',
      role: '',
      company_id: 0,
      department_id: 0
    };
    this.editingEmployee = false;
    this.showForm = true;
    this.filteredDepartments = this.departments;
  }

  editEmployee(employee: Employee): void {
    this.currentEmployee = { ...employee };
    this.editingEmployee = true;
    this.showForm = true;
    this.onCompanyChange();
  }

  saveEmployee(): void {
    if (this.editingEmployee) {
      this.employeeService.updateEmployee(this.currentEmployee.id!, this.currentEmployee).subscribe({
        next: () => {
          this.loadEmployees();
          this.cancelForm();
        },
        error: (error) => console.error('Error updating employee:', error)
      });
    } else {
      this.employeeService.createEmployee(this.currentEmployee).subscribe({
        next: () => {
          this.loadEmployees();
          this.cancelForm();
        },
        error: (error) => console.error('Error creating employee:', error)
      });
    }
  }

  deleteEmployee(id: number): void {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.employeeService.deleteEmployee(id).subscribe({
        next: () => this.loadEmployees(),
        error: (error) => console.error('Error deleting employee:', error)
      });
    }
  }

  cancelForm(): void {
    this.showForm = false;
    this.editingEmployee = false;
  }
}
