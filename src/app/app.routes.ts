import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { RoleGuard } from './guards/role.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./components/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./components/auth/register/register.component').then(m => m.RegisterComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'admin',
    loadComponent: () => import('./components/admin/admin-panel/admin-panel.component').then(m => m.AdminPanelComponent),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['Admin', 'HR', 'Manager'] }
  },
  {
    path: 'hr-dashboard',
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['HR'] }
  },
  {
    path: 'employee-dashboard',
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['Employee'] }
  },
  {
    path: 'companies',
    loadComponent: () => import('./components/company/company-list/company-list.component').then(m => m.CompanyListComponent),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['Admin', 'HR'] }
  },
  {
    path: 'departments',
    loadComponent: () => import('./components/department/department-list/department-list.component').then(m => m.DepartmentListComponent),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['Admin', 'HR'] }
  },
  {
    path: 'employees',
    loadComponent: () => import('./components/employee/employee-list/employee-list.component').then(m => m.EmployeeListComponent),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['Admin', 'HR'] }
  },
  {
    path: 'leave-requests',
    loadComponent: () => import('./components/leave/leave-list/leave-list.component').then(m => m.LeaveListComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'apply-leave',
    loadComponent: () => import('./components/leave/apply-leave/apply-leave.component').then(m => m.ApplyLeaveComponent),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['Employee'] }
  },
  {
    path: 'approve-requests',
    loadComponent: () => import('./components/leave/approve-requests/approve-requests.component').then(m => m.ApproveRequestsComponent),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['Admin', 'HR'] }
  },
  { path: '**', redirectTo: '/login' }
];