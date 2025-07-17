import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Medication } from '../models/medication';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class MedicationService {

  private apiUrl = 'https://localhost:7053/api/Medication';
   constructor(private http: HttpClient) {}

  getAllMedications(): Observable<Medication[]> {
    return this.http.get<Medication[]>(`${this.apiUrl}`);
  }
  getMedicationById(id: number): Observable<Medication> {
    return this.http.get<Medication>(`${this.apiUrl}/${id}`);
  }

  addMedication(formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}`, formData);
  }

  updateMedication(id: number, formData: FormData): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, formData);
  }

  deleteMedication(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }



  viewLearnerMedication(learnerId: string): Observable<Medication[]> {
    return this.http.get<Medication[]>(`${this.apiUrl}/learner/${learnerId}`);
  }

  requestMedication(medicationId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/${medicationId}/request`, {});
  }

  receiveMedication(medicationId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/${medicationId}/receive`, {});
  }
}
