
import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { 
    path: 'login', 
    loadComponent: () => import('./components/auth/login/login.component').then(m => m.LoginComponent)
  },
  { 
    path: 'dashboard', 
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'companies', 
    loadComponent: () => import('./components/company/company-list/company-list.component').then(m => m.CompanyListComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'departments', 
    loadComponent: () => import('./components/department/department-list/department-list.component').then(m => m.DepartmentListComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'employees', 
    loadComponent: () => import('./components/employee/employee-list/employee-list.component').then(m => m.EmployeeListComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'leave-requests', 
    loadComponent: () => import('./components/leave/leave-list/leave-list.component').then(m => m.LeaveListComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'apply-leave', 
    loadComponent: () => import('./components/leave/apply-leave/apply-leave.component').then(m => m.ApplyLeaveComponent),
    canActivate: [AuthGuard]
  },
  { path: '**', redirectTo: '/login' }
];
