import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Feedback } from '../models/guardian';
import { Equipment } from '../models/guardian';
import { EquipmentIssue } from '../models/guardian';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class GuardianService {

  private apiUrl = 'https://localhost:7053/api/Guardian';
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
  
}