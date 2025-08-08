
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Company {
  id?: number;
  name: string;
  address: string;
  phone: string;
  email: string;
  created_at?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CompanyService {
  private apiUrl = 'http://localhost/leave-management/api/endpoints/companies.php';

  constructor(private http: HttpClient) {}

  getCompanies(): Observable<Company[]> {
    return this.http.get<Company[]>(this.apiUrl);
  }

  getCompany(id: number): Observable<Company> {
    return this.http.get<Company>(`${this.apiUrl}?id=${id}`);
  }

  createCompany(company: Company): Observable<any> {
    return this.http.post(this.apiUrl, company);
  }

  updateCompany(id: number, company: Company): Observable<any> {
    return this.http.put(`${this.apiUrl}?id=${id}`, company);
  }

  deleteCompany(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}?id=${id}`);
  }
}
