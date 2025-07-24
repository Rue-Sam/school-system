import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Learner,Guardian } from '../models/user';
import {MedicalFile, CreateFullMedicalFileDto,  MedicalHistory, HospitalisationHistory, MedicalFileAttachment, Diagnosis } from '../models/therapy';



@Injectable({
  providedIn: 'root'
})
export class LearnerService {
  private apiUrl = 'http://192.168.0.164:5000/api/User/learner';
  private base = 'http://192.168.0.164:5000/api/admin/learners';

  constructor(private http: HttpClient) {}

 private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('jwt');
    return new HttpHeaders().set('Authorization', `Bearer ${token}`);
  }


  /** Creates MedicalFile + History + Hospitalisations in one shot */
  createFullMedicalFile(
    learnerId: string,
    dto: CreateFullMedicalFileDto
  ): Observable<MedicalFile> {
    return this.http.post<MedicalFile>(
      `${this.base}/${learnerId}/file/full`,
      dto,
      { headers: this.getHeaders() }
    );
  }

  // 1️⃣ Create the MedicalFile
  createMedicalFile(
    learnerId: string,
    dto: { medicalAidScheme: string }
  ): Observable<MedicalFile> {
    return this.http.post<MedicalFile>(
      `${this.base}/${learnerId}/file`,
      dto,
      { headers: this.getHeaders() }
    );
  }

  // 2️⃣ Create the MedicalHistory
  createMedicalHistory(
    learnerId: string,
    fileId: number,
    dto: {
      placeOfBirth: string;
      birthHistory: string;
      allergy: string;
      specialistSeen: string;
      physicalDevelopment: string;
    }
  ): Observable<MedicalHistory> {
    return this.http.post<MedicalHistory>(
      `${this.base}/${learnerId}/file/${fileId}/history`,
      dto,
      { headers: this.getHeaders() }
    );
  }

  createHospitalisation(
  learnerId: string,
  fileId: number,
  historyId: number,
  dto: { date: string; hospitalDiagnosis: string; description: string }
): Observable<HospitalisationHistory> {
  return this.http.post<HospitalisationHistory>(
    `http://192.168.0.164:5000/api/admin/learners/${learnerId}/file/${fileId}/history/${historyId}/hospitalisation`,
    dto,
    { headers: this.getHeaders() }
  );
}
  getMedicalFile(learnerId: string): Observable<MedicalFile> {
    return this.http.get<MedicalFile>(
      `${this.base}/${learnerId}/file`,
      { headers: this.getHeaders() }
    );
  }
   getHistory(learnerId: string, fileId: number): Observable<MedicalHistory> {
    return this.http.get<MedicalHistory>(
      `${this.base}/${learnerId}/file/${fileId}/history`,
      { headers: this.getHeaders() }
    );
  }

  /** Get hospitalisations under that history */
  getHospitalisations(
    learnerId: string,
    fileId: number,
    historyId: number
  ): Observable<HospitalisationHistory[]> {
    return this.http.get<HospitalisationHistory[]>(
      `${this.base}/${learnerId}/file/${fileId}/history/${historyId}/hospitalisation`,
      { headers: this.getHeaders() }
    );
  }
   /** Get attachments */
  getAttachments(
    learnerId: string,
    fileId: number
  ): Observable<MedicalFileAttachment[]> {
    return this.http.get<MedicalFileAttachment[]>(
      `${this.base}/${learnerId}/file/${fileId}/attachments`,
      { headers: this.getHeaders() }
    );
  }

   /** 1) Update MedicalFile (medicalAidScheme) */
  updateMedicalFile(
    learnerId: string,
    fileId: number,
    dto: { medicalAidScheme: string }
  ): Observable<void> {
    return this.http.put<void>(
      `${this.base}/${learnerId}/file/${fileId}`,
      dto,
      { headers: this.getHeaders() }
    );
  }

  /** 2) Update MedicalHistory */
  updateMedicalHistory(
    learnerId: string,
    fileId: number,
    dto: {
      placeOfBirth: string;
      birthHistory: string;
      allergy: string;
      specialistSeen: string;
      physicalDevelopment: string;
    }
  ): Observable<void> {
    return this.http.put<void>(
      `${this.base}/${learnerId}/file/${fileId}/history`,
      dto,
      { headers: this.getHeaders() }
    );
  }

  /** 3) Update a single HospitalisationHistory */
  updateHospitalisation(
    learnerId: string,
    fileId: number,
    historyId: number,
    hospitalisationId: number,
    dto: { date: string; hospitalDiagnosis: string; description: string }
  ): Observable<void> {
    return this.http.put<void>(
      `${this.base}/${learnerId}/file/${fileId}/history/${historyId}/hospitalisation/${hospitalisationId}`,
      dto,
      { headers: this.getHeaders() }
    );
  }

  getLearners(): Observable<Learner[]> {
  const token = localStorage.getItem('jwt');
  const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
  return this.http.get<Learner[]>(this.apiUrl, { headers });
}

  addLearner(learner: Learner): Observable<any> {
    return this.http.post(this.apiUrl, learner, { headers: this.getHeaders() });
  }
  
  getLearnerById(id: string): Observable<Learner> {
  const headers = new HttpHeaders().set('Authorization', `Bearer ${localStorage.getItem('jwt')}`);
  return this.http.get<Learner>(`${this.apiUrl}/${id}`, { headers });
}

updateLearner(id: string, learner: Learner): Observable<any> {
  const headers = new HttpHeaders().set('Authorization', `Bearer ${localStorage.getItem('jwt')}`);
  return this.http.put(`${this.apiUrl}/${id}`, learner, { headers });
}
assignLearnersToClass(classId: number, learnerIds: string[]): Observable<void> {
    const token = localStorage.getItem('jwt')!;
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.post<void>(
  `http://192.168.0.164:5000/api/Academic/class/${classId}/assign-learners`,
  { learnerIds },
  { headers }
);

  }
}
