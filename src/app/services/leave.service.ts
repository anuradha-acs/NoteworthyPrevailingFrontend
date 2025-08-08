
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface LeaveType {
  id: number;
  name: string;
  description: string;
}

export interface LeaveRequest {
  id?: number;
  user_id: number;
  leave_type_id: number;
  start_date: string;
  end_date: string;
  reason: string;
  status: string;
  remarks?: string;
  created_at?: string;
  username?: string;
  leave_type_name?: string;
}

@Injectable({
  providedIn: 'root'
})
export class LeaveService {
  private apiUrl = 'http://localhost/leave-management/api/endpoints';

  constructor(private http: HttpClient) {}

  getLeaveTypes(): Observable<LeaveType[]> {
    return this.http.get<LeaveType[]>(`${this.apiUrl}/leave_types.php`);
  }

  getLeaveRequests(): Observable<LeaveRequest[]> {
    return this.http.get<LeaveRequest[]>(`${this.apiUrl}/leave_requests.php`);
  }

  createLeaveRequest(leaveRequest: LeaveRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}/leave_requests.php`, leaveRequest);
  }

  updateLeaveRequest(id: number, leaveRequest: Partial<LeaveRequest>): Observable<any> {
    return this.http.put(`${this.apiUrl}/leave_requests.php?id=${id}`, leaveRequest);
  }

  approveLeaveRequest(id: number, remarks?: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/leave_requests.php?id=${id}`, {
      status: 'Approved',
      remarks: remarks || ''
    });
  }

  rejectLeaveRequest(id: number, remarks?: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/leave_requests.php?id=${id}`, {
      status: 'Rejected',
      remarks: remarks || ''
    });
  }
}
