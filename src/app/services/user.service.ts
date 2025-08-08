
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from './auth.service';

export interface UpdateUserRoleRequest {
  user_id: number;
  role: string;
}

export interface UpdateUserStatusRequest {
  user_id: number;
  is_active: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost/leave-management/api';

  constructor(private http: HttpClient) {}

  getAllUsers(): Observable<{success: boolean, users: User[], message: string}> {
    return this.http.get<{success: boolean, users: User[], message: string}>(`${this.apiUrl}/endpoints/users.php`);
  }

  updateUserRole(userId: number, role: string): Observable<{success: boolean, message: string}> {
    return this.http.put<{success: boolean, message: string}>(`${this.apiUrl}/endpoints/users.php`, {
      action: 'update_role',
      user_id: userId,
      role: role
    });
  }

  updateUserStatus(userId: number, isActive: boolean): Observable<{success: boolean, message: string}> {
    return this.http.put<{success: boolean, message: string}>(`${this.apiUrl}/endpoints/users.php`, {
      action: 'update_status',
      user_id: userId,
      is_active: isActive
    });
  }
}
