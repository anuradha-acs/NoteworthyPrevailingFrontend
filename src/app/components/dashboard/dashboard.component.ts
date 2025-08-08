
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="dashboard">
      <nav class="navbar">
        <div class="nav-brand">
          <h2>Leave Management System</h2>
        </div>
        <div class="nav-user">
          <span>Welcome, {{ currentUser?.username }}</span>
          <button (click)="logout()" class="logout-btn">Logout</button>
        </div>
      </nav>
      
      <div class="dashboard-content">
        <aside class="sidebar">
          <ul class="nav-menu">
            <li><a routerLink="/dashboard" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Dashboard</a></li>
            <li *ngIf="isAdminOrHR()"><a routerLink="/companies" routerLinkActive="active">Companies</a></li>
            <li *ngIf="isAdminOrHR()"><a routerLink="/departments" routerLinkActive="active">Departments</a></li>
            <li *ngIf="isAdminOrHR()"><a routerLink="/employees" routerLinkActive="active">Employees</a></li>
            <li><a routerLink="/leave-requests" routerLinkActive="active">Leave Requests</a></li>
            <li *ngIf="currentUser?.role === 'Employee'"><a routerLink="/apply-leave" routerLinkActive="active">Apply Leave</a></li>
            <li *ngIf="isAdminOrHR()"><a routerLink="/approve-requests" routerLinkActive="active">Approve Requests</a></li>
          </ul>
        </aside>
        
        <main class="main-content">
          <div class="dashboard-cards">
            <div class="card">
              <h3>Quick Stats</h3>
              <p>Role: {{ currentUser?.role }}</p>
              <p>Department ID: {{ currentUser?.department_id }}</p>
              <p>Company ID: {{ currentUser?.company_id }}</p>
            </div>
            
            <div class="card" *ngIf="currentUser?.role === 'Employee'">
              <h3>Apply for Leave</h3>
              <p>Submit your leave requests here</p>
              <a routerLink="/apply-leave" class="btn btn-primary">Apply Leave</a>
            </div>
            
            <div class="card">
              <h3>Leave Requests</h3>
              <p>View and manage leave requests</p>
              <a routerLink="/leave-requests" class="btn btn-primary">View Requests</a>
            </div>
            
            <div class="card" *ngIf="isAdminOrHR()">
              <h3>Manage System</h3>
              <p>Manage companies, departments, and employees</p>
              <a routerLink="/companies" class="btn btn-primary">Manage</a>
            </div>
          </div>
        </main>
      </div>
    </div>
  `,
  styles: [`
    .dashboard {
      min-height: 100vh;
      background-color: #f8f9fa;
    }
    .navbar {
      background-color: #343a40;
      color: white;
      padding: 1rem 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .nav-brand h2 {
      margin: 0;
    }
    .nav-user {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    .logout-btn {
      background-color: #dc3545;
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
    }
    .logout-btn:hover {
      background-color: #c82333;
    }
    .dashboard-content {
      display: flex;
      min-height: calc(100vh - 80px);
    }
    .sidebar {
      width: 250px;
      background-color: white;
      box-shadow: 2px 0 5px rgba(0,0,0,0.1);
      padding: 1rem 0;
    }
    .nav-menu {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .nav-menu li {
      margin: 0;
    }
    .nav-menu a {
      display: block;
      padding: 1rem 1.5rem;
      text-decoration: none;
      color: #333;
      transition: background-color 0.3s;
    }
    .nav-menu a:hover,
    .nav-menu a.active {
      background-color: #007bff;
      color: white;
    }
    .main-content {
      flex: 1;
      padding: 2rem;
    }
    .dashboard-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.5rem;
    }
    .card {
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .card h3 {
      margin-top: 0;
      color: #333;
    }
    .btn {
      display: inline-block;
      padding: 0.5rem 1rem;
      text-decoration: none;
      border-radius: 4px;
      text-align: center;
      cursor: pointer;
    }
    .btn-primary {
      background-color: #007bff;
      color: white;
    }
    .btn-primary:hover {
      background-color: #0056b3;
    }
  `]
})
export class DashboardComponent implements OnInit {
  currentUser: User | null = null;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  isAdminOrHR(): boolean {
    return this.currentUser?.role === 'Admin' || this.currentUser?.role === 'HR';
  }

  logout(): void {
    this.authService.logout().subscribe(() => {
      this.router.navigate(['/login']);
    });
  }
}
