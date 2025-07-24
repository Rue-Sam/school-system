import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TherapistDto, TeacherDto } from '../models/user';
import { LessonPlanDto, CreateLessonPlanDto, UpdateLessonPlanDto, Grade, SubjectDto, ClassDto, CreateClassDto, UpdateClassDto, AssignToClassDto } from '../models/academic';

@Injectable({
  providedIn: 'root'
})

export class AcademicService {
  private api = 'http://192.168.0.164:5000/api/Academic';
  private apiUrl = 'http://192.168.0.164:5000/api/Teacher';

  constructor(private http: HttpClient) { }
  private jsonHeaders() {
    return new HttpHeaders({ 'Content-Type': 'application/json' });
  }

  getLessonPlans(): Observable<LessonPlanDto[]> {
    const token = localStorage.getItem('jwt')!;
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get<LessonPlanDto[]>(`${this.apiUrl}/lessonplans`, { headers });
  }

  createLessonPlan(dto: CreateLessonPlanDto): Observable<LessonPlanDto> {
    const token = localStorage.getItem('jwt')!;
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.post<LessonPlanDto>(`${this.apiUrl}/lessonplans`, dto, { headers });
  }

  updateLessonPlan(dto: UpdateLessonPlanDto): Observable<void> {
    const token = localStorage.getItem('jwt')!;
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.put<void>(`${this.apiUrl}/lessonplans/${dto.lessonPlanId}`, dto, { headers });
  }

  getAllClasses(): Observable<ClassDto[]> {
    return this.http.get<ClassDto[]>(`${this.api}/class`);
  }
  getClassById(id: number): Observable<ClassDto> {
    return this.http.get<ClassDto>(`${this.api}/${id}/class`);
  }

  createClass(dto: CreateClassDto): Observable<ClassDto> {
    return this.http.post<ClassDto>(`${this.api}/class`, dto, {
      headers: this.jsonHeaders(),
    });
  }

  deleteClass(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}/class`, {
      headers: this.jsonHeaders(),
    });
  }
  getTeachers(): Observable<TeacherDto[]> {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${localStorage.getItem('jwt')}`);
    return this.http.get<TeacherDto[]>(`${this.api}/teachers`, { headers });
  }

  updateClass(dto: UpdateClassDto): Observable<void> {
    return this.http.put<void>(`${this.api}/update`, dto, {
      headers: this.jsonHeaders(),
    });
  }

  assignLearner(classId: number, userId: string): Observable<void> {
    return this.http.post<void>(
      `${this.api}/${classId}/assign-learner`,
      { userId } as AssignToClassDto,
      { headers: this.jsonHeaders() }
    );
  }

  assignTeacher(classId: number, userId: string): Observable<void> {
    return this.http.post<void>(
      `${this.api}/${classId}/assign-teacher`,
      { userId } as AssignToClassDto,
      { headers: this.jsonHeaders() }
    );
  }

  getTherapists(): Observable<TherapistDto[]> {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${localStorage.getItem('jwt')}`);
    return this.http.get<TherapistDto[]>(`${this.api}/therapists`, { headers });

  }

  assignOccupationalTherapist(
    classId: number,
    userId: string
  ): Observable<void> {
    return this.http.post<void>(
      `${this.api}/${classId}/assign-occupational-therapist`,
      { userId } as AssignToClassDto,
      { headers: this.jsonHeaders() }
    );
  }

  assignSpeechTherapist(classId: number, userId: string): Observable<void> {
    return this.http.post<void>(
      `${this.api}/${classId}/assign-speech-therapist`,
      { userId } as AssignToClassDto,
      { headers: this.jsonHeaders() }
    );
  }

  assignPhysicalTherapist(
    classId: number,
    userId: string
  ): Observable<void> {
    return this.http.post<void>(
      `${this.api}/${classId}/assign-physical-therapist`,
      { userId } as AssignToClassDto,
      { headers: this.jsonHeaders() }
    );
  }

  /** GET: all grades */
  getGrades(): Observable<Grade[]> {
    return this.http.get<Grade[]>(`${this.api}/grades`);
  }

  /** POST: create a new grade */
  createGrade(level: string): Observable<Grade> {
    return this.http.post<Grade>(`${this.api}/grades`, { level });
  }

  getSubjects(): Observable<SubjectDto[]> {
    return this.http.get<SubjectDto[]>(`${this.api}/subjects`);
  }

  getSubject(id: number): Observable<SubjectDto> {
    return this.http.get<SubjectDto>(`${this.api}/subjects/${id}`);
  }

  createSubject(s: Omit<SubjectDto, 'id'>): Observable<SubjectDto> {
    return this.http.post<SubjectDto>(this.api, s);
  }

  updateSubject(s: SubjectDto): Observable<void> {
    return this.http.put<void>(`${this.api}/subjects/${s.id}`, s);
  }
}
