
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
export interface SubjectDto {
  id: number;
  name: string;
  code?: string;
  description?: string;
}


// LESSON PLAN INTERFACES
export interface LessonPlanDto {
  lessonPlanId:     number;
  teacherId?:        number;
  lessonPlanName: string;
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
   lessonPlanName: string;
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

export interface Merit {
  meritId: number;
  name: string;
  description: string;
  points: number;
  dateAwarded?: string | null; // can be null
  progressStatus: string;
}

export interface IndividualizedEducationPlanDto {
  individualizedEducationPlanId: number;
  learnerId: string;
  lessonPlanId: number;
   meritId?: number | null;
  goals: string;
  iepName: string;
  startDate: string;         // Or Date
  endDate: string;           // Or Date
  progressTracking?: string;
  description?: string;
}
export interface AssessmentSchedule {
  assessmentScheduleId: number;
  assessmentDate: string;
  assessmentName: string;
  assessmentType: string;
  achievableMark: number;
  lessonPlanId: number;
}
export interface AssessmentScheduleCreateDto {
  assessmentDate: string;
  assessmentName: string;
  assessmentType: string;
  achievableMark: number;
  lessonPlanId: number;
}
