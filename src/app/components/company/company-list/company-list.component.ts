
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CompanyService, Company } from '../../../services/company.service';
import { DashboardComponent } from '../../dashboard/dashboard.component';

@Component({
  selector: 'app-company-list',
  standalone: true,
  imports: [CommonModule, FormsModule, DashboardComponent],
  template: `
    <app-dashboard>
      <div class="company-management">
        <h2>Company Management</h2>
        
        <div class="add-form" *ngIf="showForm">
          <h3>{{ editingCompany ? 'Edit Company' : 'Add New Company' }}</h3>
          <form (ngSubmit)="saveCompany()">
            <div class="form-group">
              <label>Name:</label>
              <input type="text" [(ngModel)]="currentCompany.name" name="name" required>
            </div>
            <div class="form-group">
              <label>Address:</label>
              <input type="text" [(ngModel)]="currentCompany.address" name="address" required>
            </div>
            <div class="form-group">
              <label>Phone:</label>
              <input type="tel" [(ngModel)]="currentCompany.phone" name="phone" required>
            </div>
            <div class="form-group">
              <label>Email:</label>
              <input type="email" [(ngModel)]="currentCompany.email" name="email" required>
            </div>
            <div class="form-actions">
              <button type="submit" class="btn btn-primary">{{ editingCompany ? 'Update' : 'Add' }}</button>
              <button type="button" (click)="cancelForm()" class="btn btn-secondary">Cancel</button>
            </div>
          </form>
        </div>
        
        <div class="company-list">
          <div class="list-header">
            <h3>Companies</h3>
            <button (click)="showAddForm()" class="btn btn-primary">Add Company</button>
          </div>
          
          <table class="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Address</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let company of companies">
                <td>{{ company.name }}</td>
                <td>{{ company.address }}</td>
                <td>{{ company.phone }}</td>
                <td>{{ company.email }}</td>
                <td>
                  <button (click)="editCompany(company)" class="btn btn-sm btn-warning">Edit</button>
                  <button (click)="deleteCompany(company.id!)" class="btn btn-sm btn-danger">Delete</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </app-dashboard>
  `,
  styles: [`
    .company-management {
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
    .form-group input {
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
      justify-content: between;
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
export class CompanyListComponent implements OnInit {
  companies: Company[] = [];
  currentCompany: Company = { name: '', address: '', phone: '', email: '' };
  showForm = false;
  editingCompany = false;

  constructor(private companyService: CompanyService) {}

  ngOnInit(): void {
    this.loadCompanies();
  }

  loadCompanies(): void {
    this.companyService.getCompanies().subscribe({
      next: (companies) => this.companies = companies,
      error: (error) => console.error('Error loading companies:', error)
    });
  }

  showAddForm(): void {
    this.currentCompany = { name: '', address: '', phone: '', email: '' };
    this.editingCompany = false;
    this.showForm = true;
  }

  editCompany(company: Company): void {
    this.currentCompany = { ...company };
    this.editingCompany = true;
    this.showForm = true;
  }

  saveCompany(): void {
    if (this.editingCompany) {
      this.companyService.updateCompany(this.currentCompany.id!, this.currentCompany).subscribe({
        next: () => {
          this.loadCompanies();
          this.cancelForm();
        },
        error: (error) => console.error('Error updating company:', error)
      });
    } else {
      this.companyService.createCompany(this.currentCompany).subscribe({
        next: () => {
          this.loadCompanies();
          this.cancelForm();
        },
        error: (error) => console.error('Error creating company:', error)
      });
    }
  }

  deleteCompany(id: number): void {
    if (confirm('Are you sure you want to delete this company?')) {
      this.companyService.deleteCompany(id).subscribe({
        next: () => this.loadCompanies(),
        error: (error) => console.error('Error deleting company:', error)
      });
    }
  }

  cancelForm(): void {
    this.showForm = false;
    this.editingCompany = false;
  }
}
