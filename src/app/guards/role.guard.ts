
import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const requiredRoles = route.data?.['roles'] as string[];
    
    if (!requiredRoles || requiredRoles.length === 0) {
      return true; // No role restriction
    }

    const user = this.authService.getCurrentUser();
    
    if (!user) {
      this.router.navigate(['/login']);
      return false;
    }

    if (requiredRoles.includes(user.role)) {
      return true;
    }

    // Redirect based on user role
    switch (user.role) {
      case 'Admin':
      case 'HR':
      case 'Manager':
        this.router.navigate(['/admin']);
        break;
      case 'Employee':
        this.router.navigate(['/employee-dashboard']);
        break;
      default:
        this.router.navigate(['/dashboard']);
    }
    
    return false;
  }
}
