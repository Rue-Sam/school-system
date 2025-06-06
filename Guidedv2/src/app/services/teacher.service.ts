import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ClassWithLearners, DashboardCounts, LessonPlanDto, CreateLessonPlanDto } from '../models/academic';

@Injectable({
  providedIn: 'root'
})
export class TeacherService {
private readonly baseUrl = 'http://10.211.55.4:5000/api/Teacher';
private readonly base = 'http://10.211.55.4:5000/api/Teacher';

   constructor(private http: HttpClient) {}

   /** GET /api/teacher/classes */
  getClassesWithLearners(): Observable< ClassWithLearners []> {
    return this.http.get< ClassWithLearners []>(`${this.baseUrl}/classes`);
  }

  getDashboardCounts(): Observable<DashboardCounts> {
    return this.http.get<DashboardCounts>(`${this.baseUrl}/dashboard-counts`);
  }

  getLessonPlans(): Observable<LessonPlanDto[]> {
    return this.http.get<LessonPlanDto[]>(`${this.base}/lessonplans`);
  }

  /** Create a new lesson plan */
  createLessonPlan(dto: CreateLessonPlanDto): Observable<any> {
    return this.http.post(`${this.base}/lessonplans`, dto);
  }

  /** Update an existing lesson plan */
  updateLessonPlan(id: number, dto: CreateLessonPlanDto): Observable<any> {
    return this.http.put(`${this.base}/lessonplans/${id}`, dto);
  }

  /** Delete a lesson plan */
  deleteLessonPlan(id: number): Observable<any> {
    return this.http.delete(`${this.base}/lessonplans/${id}`);
  }
  

}
