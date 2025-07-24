import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { LoginDto, StoredUser, LoginResponse, CreateEmployeeDto, Learner } from '../models/user';
import { catchError, map } from 'rxjs/operators';
import { tap } from 'rxjs/operators';
import { Route } from '@angular/router';
import { EmployeeService } from './employee.service';




@Injectable({
  providedIn: 'root'
})

export class UserService {
  private apiUrl = 'http://192.168.0.164:5000/api/User';
  public userRoles: string[] = [];

 

  constructor(private http: HttpClient, private router: Router) {}
  
  login(loginData: LoginDto): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, loginData);
  }

  saveUser(user: StoredUser) {
    localStorage.setItem('user', JSON.stringify(user));
  }

  getUser(): StoredUser | null {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
  
  saveToken(token: string) {
    localStorage.setItem('token', token);
  }
 // user.service.ts
getToken(): string | null {
  if (typeof window === 'undefined' || typeof window.localStorage === 'undefined') {
    return null;
  }
  const token = localStorage.getItem('token');
    // ✅ Make sure token has at least 2 dots (well-formed)
    if (token && token.split('.').length !== 3) {
      console.warn('⚠️ Token is malformed. This will cause 401 errors.');
    }
    
  console.log('Retrieved token:', token);
  return token;
}

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/homepage']);
  }
}