import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Archive } from '../models/archive';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class ArchiveService {
  private baseUrl = 'http://192.168.0.164:5000/api/Archive';

  constructor(private http: HttpClient) {}

  getAllArchives(): Observable<Archive[]> {
    return this.http.get<Archive[]>(this.baseUrl);
  }

  getLearnerArchives(): Observable<Archive[]> {
    return this.http.get<Archive[]>(`${this.baseUrl}/learners`);
  }

  getEmployeeArchives(): Observable<Archive[]> {
    return this.http.get<Archive[]>(`${this.baseUrl}/employees`);
  }

  archiveUser(archive: Partial<Archive>): Observable<Archive> {
    return this.http.post<Archive>(this.baseUrl, archive);
  }

  deleteArchive(userId: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${userId}`, { responseType: 'text' });
  }
}
