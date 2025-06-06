
//CLASS Interfaces
export interface ClassDto {
  id: number;
  name: string;
  description: string;
  gradeId: number;
}

export interface CreateClassDto {
  name: string;
  description?: string;
  gradeId: number;
}

export interface UpdateClassDto extends CreateClassDto {
  id: number;
}

export interface AssignToClassDto {
  userId: string;
}


//GRADE INTERFACES
export interface Grade {
  id: number;
  level: string;
}

//SUBJECT INTERFACES
export interface Subject {
  id: number;
  name: string;
  code?: string;
  description?: string;
}

// LESSON PLAN INTERFACES
export interface LessonPlanDto {
  lessonPlanId:     number;
  teacherId?:        number;
  lessonPlanCategory: string;
  startDate:        string;   // ISO strings
  endDate:          string;
  planStatus:       string;
  subjectId:        number;
  subjectName:        string;
  coreConcepts:     string;
  objective:        string;
  filepath:         string;
  uploadDate:       string;
}

// (Optional) For Create/Update:
export interface CreateLessonPlanDto {
  
  lessonPlanCategory: string;
  startDate: string;
  endDate: string;
  planStatus: string;
  subjectId: number;
  coreConcepts: string;
  objective: string;
  filepath?: string;
}
export interface UpdateLessonPlanDto extends CreateLessonPlanDto {
  lessonPlanId: number;
}

//ACADEMIC DASHBOARD INTERFACES
export interface LearnerListDto {
  learnerId: string;
  firstName: string;
  lastName: string;
}

export interface ClassWithLearners {
  classId:   number;
  className: string;
  learners:  LearnerListDto[];
}

export interface DashboardCounts {
  totalLearners:    number;
  totalLessonPlans: number;
}