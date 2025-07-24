import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee, UpdateEmployeeDto,  CreateEmployeeDto  } from '../models/user';
import { map } from 'rxjs/operators';



@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
private apiUrl = 'http://192.168.0.164:5000/api/User/employee'; // Adjust to your actual API URL

  constructor(private http: HttpClient) {}

  // GET all employees
  getEmployees(): Observable<Employee[]> {
  const token = localStorage.getItem('jwt');
  const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
  return this.http.get<any>(this.apiUrl, { headers }).pipe(
  map(response => response?.$values ?? response ?? [])
);
}

 /*addEmployee(dto: CreateEmployeeDto): Observable<any> {
    const token = localStorage.getItem('jwt')!;
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.post(this.apiUrl, dto, { headers });
  }*/
 addEmployee(employee: any): Observable<any> {
  // ALWAYS send JSON
  let headers = new HttpHeaders({ 'Content-Type': 'application/json' });

  // Only set Authorization if token is truthy
  const token = localStorage.getItem('jwt');
  if (token) {
    headers = headers.set('Authorization', `Bearer ${token}`);
  }

  return this.http.post(this.apiUrl, employee, { headers });
}

addEmployeeWithProfile(employee: CreateEmployeeDto): Observable<Employee> {
  const token = localStorage.getItem('jwt')!;
  const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
  return this.http.post<Employee>(this.apiUrl, employee, { headers });
}

getRoles(): Observable<any[]> {
  const token = localStorage.getItem('jwt');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
  return this.http.get<any>('http://192.168.0.164:5000/api/User/roles', { headers })
  .pipe(map(res => res?.$values ?? res ?? []));

}

getStatuses(): Observable<any[]> {
   const token = localStorage.getItem('jwt');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
  return this.http.get<any>('http://192.168.0.164:5000/api/User/statuses', { headers })
  .pipe(map(res => res?.$values ?? res ?? []));
}

getEmployeeById(id: string): Observable<Employee> {
  const token = localStorage.getItem('jwt');
  const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
  return this.http.get<Employee>(`${this.apiUrl}/${id}`, { headers });
}

// PUT: update existing employee with the lean DTO
  updateEmployee(id: string, dto: UpdateEmployeeDto): Observable<void> {
    const token = localStorage.getItem('jwt')!;
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.put<void>(`${this.apiUrl}/${id}`, dto, { headers });
  }


  // GET employees by role
  getEmployeesByRole(role: string): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.apiUrl}/role/${role}`);
  }

  // POST: create new employee
 
  // DELETE employee
  deleteEmployee(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
  
}
