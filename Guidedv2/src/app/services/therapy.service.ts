import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { TherapyPlan, DiagnosisDto } from '../models/therapy';

@Injectable({
  providedIn: 'root'
})
export class TherapyService {

  private apiUrl = 'http://192.168.0.164:5000/api/Therapy';

  constructor(private http: HttpClient) {}

  // GET all therapy plans
  getTherapyPlans(): Observable<TherapyPlan[]> {
    const token = localStorage.getItem('jwt');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get<any>(this.apiUrl, { headers }).pipe(
      map(response => response?.$values ?? response ?? [])
    );
  }

  // GET therapy plan by ID
  getTherapyPlanById(id: number): Observable<TherapyPlan> {
    const token = localStorage.getItem('jwt');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get<TherapyPlan>(`${this.apiUrl}/${id}`, { headers });
  }

  // POST: create new therapy plan
  addTherapyPlan(dto: TherapyPlan): Observable<TherapyPlan> {
    const token = localStorage.getItem('jwt');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.post<TherapyPlan>(this.apiUrl, dto, { headers });
  }

  // PUT: update existing therapy plan
 updateTherapyPlan(id: number, plan: TherapyPlan) {
  const token = localStorage.getItem('jwt');
  const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
  return this.http.put(`${this.apiUrl}/${id}`, plan, { headers }); // <-- use this.apiUrl
}

  // DELETE: delete therapy plan
  deleteTherapyPlan(id: number): Observable<void> {
    const token = localStorage.getItem('jwt');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers });
  }

    // GET all diagnoses
  getAllDiagnosis(): Observable<DiagnosisDto[]> {
    const token = localStorage.getItem('jwt');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get<DiagnosisDto[]>(`${this.apiUrl}/Diagnosis`, { headers });
  }

  // GET diagnosis by ID
  getDiagnosisById(id: number): Observable<DiagnosisDto> {
    const token = localStorage.getItem('jwt');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get<DiagnosisDto>(`${this.apiUrl}/Diagnosis/${id}`, { headers });
  }

  // POST: create new diagnosis
  createDiagnosis(dto: DiagnosisDto): Observable<DiagnosisDto> {
    const token = localStorage.getItem('jwt');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.post<DiagnosisDto>(`${this.apiUrl}/Diagnosis`, dto, { headers });
  }

  // PUT: update diagnosis
  updateDiagnosis(id: number, dto: DiagnosisDto): Observable<void> {
    const token = localStorage.getItem('jwt');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.put<void>(`${this.apiUrl}/Diagnosis/${id}`, dto, { headers });
  }

  // DELETE: delete diagnosis
  deleteDiagnosis(id: number): Observable<void> {
    const token = localStorage.getItem('jwt');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.delete<void>(`${this.apiUrl}/Diagnosis/${id}`, { headers });
  }
}
