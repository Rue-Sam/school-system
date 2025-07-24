import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Feedback } from '../models/guardian';
import { Equipment } from '../models/guardian';
import { EquipmentIssue, PrescriptionNote, Routine, MedicationLevel } from '../models/guardian';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class GuardianService {

  private apiUrl = 'http://192.168.0.164:5000/api/Guardian';
  constructor(private http: HttpClient) {}

  submitFeedback(feedback: Feedback): Observable<any> {
    return this.http.post(`${this.apiUrl}/feedback`, feedback);
  }
   getAllEquipment(): Observable<Equipment[]> {
    return this.http.get<Equipment[]>(`${this.apiUrl}/equipment`);
  }

  reportIssue(issue: EquipmentIssue): Observable<any> {
    return this.http.post(`${this.apiUrl}/equipment-issue`, issue);
  }

  getNotesByLearner(learnerId: string): Observable<PrescriptionNote[]> {
  return this.http.get<PrescriptionNote[]>(`${this.apiUrl}/prescription-notes/by-learner/${learnerId}`);
}

addNote(formData: FormData) {
  return this.http.post(`${this.apiUrl}/prescription-note`, formData);
}

updateNote(id: number, formData: FormData) {
  return this.http.put(`${this.apiUrl}/prescription-note/${id}`, formData);
}

getRoutineByLearnerId(learnerId: string) {
  return this.http.get<Routine>(`${this.apiUrl}/learner-routine/${learnerId}`);
}

getMedicationLevels(learnerId: string) {
  return this.http.get<MedicationLevel[]>(`${this.apiUrl}/medication-levels/${learnerId}`);
}


  
}