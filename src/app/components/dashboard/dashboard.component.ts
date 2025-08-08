
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="dashboard-layout">
      <nav class="sidebar">
        <div class="sidebar-header">
          <h3>Leave Management</h3>
        </div>
        <ul class="nav-menu">
          <li><a routerLink="/dashboard" routerLinkActive="active">Dashboard</a></li>
          <li *ngIf="isEmployee()"><a routerLink="/apply-leave" routerLinkActive="active">Apply Leave</a></li>
          <li><a routerLink="/leave-requests" routerLinkActive="active">My Leave Requests</a></li>
          <li *ngIf="isHROrAdmin()"><a routerLink="/approve-requests" routerLinkActive="active">Approve Requests</a></li>
          <li *ngIf="isHROrAdmin()"><a routerLink="/companies" routerLinkActive="active">Companies</a></li>
          <li *ngIf="isHROrAdmin()"><a routerLink="/employees" routerLinkActive="active">Employees</a></li>
          <li *ngIf="isAdmin()"><a routerLink="/admin" routerLinkActive="active">Admin Panel</a></li>
        </ul>
        <div class="sidebar-footer">
          <button (click)="logout()" class="btn btn-danger">Logout</button>
        </div>
      </nav>
      <main class="main-content">
        <div class="content-header">
          <h2>Welcome, {{ currentUser?.first_name }}!</h2>
          <p class="role-badge">{{ currentUser?.role }}</p>
        </div>
        <div class="dashboard-stats" *ngIf="router.url === '/dashboard'">
          <div class="stat-card">
            <h3>Total Leave Requests</h3>
            <p class="stat-number">{{ stats.totalRequests || 0 }}</p>
          </div>
          <div class="stat-card">
            <h3>Pending Requests</h3>
            <p class="stat-number">{{ stats.pendingRequests || 0 }}</p>
          </div>
          <div class="stat-card">
            <h3>Approved Requests</h3>
            <p class="stat-number">{{ stats.approvedRequests || 0 }}</p>
          </div>
        </div>
        <ng-content></ng-content>
      </main>
    </div>
  `,
  styles: [`
    .dashboard-layout {
      display: flex;
      min-height: 100vh;
    }
    .sidebar {
      width: 250px;
      background-color: #2c3e50;
      color: white;
      padding: 0;
      display: flex;
      flex-direction: column;
    }
    .sidebar-header {
      padding: 20px;
      background-color: #34495e;
      text-align: center;
      border-bottom: 1px solid #465669;
    }
    .sidebar-header h3 {
      margin: 0;
      font-size: 18px;
    }
    .nav-menu {
      list-style: none;
      padding: 0;
      margin: 0;
      flex: 1;
    }
    .nav-menu li a {
      display: block;
      padding: 15px 20px;
      color: #ecf0f1;
      text-decoration: none;
      transition: background-color 0.3s;
      border-bottom: 1px solid #34495e;
    }
    .nav-menu li a:hover,
    .nav-menu li a.active {
      background-color: #3498db;
    }
    .sidebar-footer {
      padding: 20px;
      border-top: 1px solid #34495e;
    }
    .main-content {
      flex: 1;
      padding: 20px;
      background-color: #f8f9fa;
    }
    .content-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30px;
      padding-bottom: 15px;
      border-bottom: 2px solid #e9ecef;
    }
    .role-badge {
      background-color: #3498db;
      color: white;
      padding: 5px 15px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: bold;
      text-transform: uppercase;
    }
    .dashboard-stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      margin-bottom: 30px;
    }
    .stat-card {
      background: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      text-align: center;
    }
    .stat-card h3 {
      margin: 0 0 10px 0;
      font-size: 14px;
      color: #6c757d;
      text-transform: uppercase;
    }
    .stat-number {
      font-size: 32px;
      font-weight: bold;
      color: #3498db;
      margin: 0;
    }
    @media (max-width: 768px) {
      .dashboard-layout {
        flex-direction: column;
      }
      .sidebar {
        width: 100%;
        order: 2;
      }
      .main-content {
        order: 1;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  currentUser: any;
  stats = {
    totalRequests: 0,
    pendingRequests: 0,
    approvedRequests: 0
  };

  constructor(
    private authService: AuthService,
    public router: Router
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.loadStats();
  }

  loadStats(): void {
    // Load dashboard statistics
    // This would typically call a service to get stats
  }

  isEmployee(): boolean {
    return this.authService.hasRole('Employee');
  }

  isHROrAdmin(): boolean {
    return this.authService.hasRole('HR') || this.authService.hasRole('Admin');
  }

  isAdmin(): boolean {
    return this.authService.hasRole('Admin');
  }

  logout(): void {
    this.authService.logout().subscribe(() => {
      this.router.navigate(['/login']);
    });
  }
}
