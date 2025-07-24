import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ClassWithLearners, DashboardCounts, LessonPlanDto, CreateLessonPlanDto, SubjectDto, IndividualizedEducationPlanDto, Merit, AssessmentSchedule, AssessmentScheduleCreateDto } from '../models/academic';

@Injectable({
  providedIn: 'root'
})
export class TeacherService {
private readonly baseUrl = 'http://192.168.0.164:5000/api/Teacher';
private readonly base = 'http://192.168.0.164:5000/api/Teacher';

   constructor(private http: HttpClient) {}

   /** GET /api/teacher/classes */
  getClassesWithLearners(): Observable< ClassWithLearners []> {
    return this.http.get< ClassWithLearners []>(`${this.baseUrl}/classes`);
  }
 getLessonPlansByCurrentTeacher(): Observable<LessonPlanDto[]> {
    return this.http.get<LessonPlanDto[]>(`${this.baseUrl}/lessonplans`);
  }
  createLessonPlan(formData: FormData): Observable<any> {
    return this.http.post(`${this.baseUrl}/lessonplan`, formData);
  }

  getAllSubjects(): Observable<SubjectDto[]> {
    return this.http.get<SubjectDto[]>(`${this.baseUrl}/subjects`);
  }
  
getLessonPlanById(id: number): Observable<LessonPlanDto> {
  return this.http.get<LessonPlanDto>(`${this.baseUrl}/lessonplans/${id}`);
}

  getDashboardCounts(): Observable<DashboardCounts> {
    return this.http.get<DashboardCounts>(`${this.baseUrl}/dashboard-counts`);
  }

  getLessonPlans(): Observable<LessonPlanDto[]> {
    return this.http.get<LessonPlanDto[]>(`${this.base}/lessonplans`);
  }

  
  

  /** Update an existing lesson plan */
  updateLessonPlan(id: number, formData: FormData): Observable<any> {
  return this.http.put(`${this.baseUrl}/lessonplans/${id}`, formData);
}


  /** Delete a lesson plan */
  deleteLessonPlan(id: number): Observable<any> {
    return this.http.delete(`${this.base}/lessonplans/${id}`);
  }

getAllIeps(): Observable<IndividualizedEducationPlanDto[]> {
  return this.http.get<IndividualizedEducationPlanDto[]>(`${this.baseUrl}/ieps`);
}

createIep(dto: any): Observable<any> {
  return this.http.post(`${this.baseUrl}/ieps`, dto);
}

getIepById(id: number): Observable<IndividualizedEducationPlanDto> {
  return this.http.get<IndividualizedEducationPlanDto>(`${this.baseUrl}/ieps/${id}`);
}
getAllMerits(): Observable<Merit[]> {
  return this.http.get<Merit[]>(`${this.baseUrl}/merits`);
}

updateIep(id: number, dto: Partial<IndividualizedEducationPlanDto>): Observable<any> {
  return this.http.put(`${this.baseUrl}/ieps/${id}`, dto);
}

// src/app/services/teacher.service.ts

deleteIep(id: number): Observable<any> {
  return this.http.delete(`${this.baseUrl}/ieps/${id}`);
}

// Assessment schedule

getAssessmentSchedules(): Observable<AssessmentSchedule[]> {
  return this.http.get<AssessmentSchedule[]>(`${this.baseUrl}/assessmentschedules`);
}
getAssessmentScheduleById(id: number): Observable<AssessmentSchedule> {
  return this.http.get<AssessmentSchedule>(`${this.baseUrl}/assessmentschedules/${id}`);
}

createAssessmentSchedule(dto: AssessmentScheduleCreateDto): Observable<any> {
  return this.http.post(`${this.baseUrl}/assessmentschedules`, dto);
}

updateAssessmentSchedule(id: number, dto: AssessmentScheduleCreateDto): Observable<any> {
  return this.http.put(`${this.baseUrl}/assessmentschedules/${id}`, dto);
}

deleteAssessmentSchedule(id: number): Observable<any> {
  return this.http.delete(`${this.baseUrl}/assessmentschedules/${id}`);
}

getClassesByTeacherId(teacherId: string): Observable<any[]> {
  return this.http.get<any[]>(`http://localhost:5000/api/Teacher/teacher/${teacherId}`);
}

getTeacherAssessmentsByDate(teacherId: string, date: string): Observable<any[]> {
  return this.http.get<any[]>(`http://10.211.55.4:5000/api/Teacher/assessment/teacher/${teacherId}/date/${date}`);
}







  

}
