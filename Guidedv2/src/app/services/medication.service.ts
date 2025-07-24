import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Medication, PrescriptionNote, LearnerMedication } from '../models/medication';
import { Observable } from 'rxjs';
import { CreateOrderDto } from '../models/equipment';


@Injectable({
  providedIn: 'root'
})
export class MedicationService {

  private apiUrl = 'http://192.168.0.164:5000/api/Medication';
   private baseUrl = 'http://192.168.0.164:5000/api/Equipment';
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

  placeMedicationOrder(order: CreateOrderDto) {
  return this.http.post(`${this.baseUrl}/order`, order);
}

getPrescriptionNotes(learnerId: string): Observable<PrescriptionNote[]> {
  return this.http.get<PrescriptionNote[]>(`${this.apiUrl}/${learnerId}/prescription-notes`);
}



 getLearnerMedications(learnerId: string) {
  return this.http.get<LearnerMedication[]>(`${this.apiUrl}/learner/${learnerId}/medications`);
}

  requestMedication(medicationId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/${medicationId}/request`, {});
  }

  receiveMedication(medicationId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/${medicationId}/receive`, {});
  }

  requestPrescribedMedication(learnerId: string) {
  return this.http.post<{ message: string }>(
    `${this.apiUrl}/learner/${learnerId}/request-medication`, 
    {}
  );
}

}
