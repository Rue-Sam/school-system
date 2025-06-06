import { Diagnosis } from './therapy';

export interface LoginDto {
  usernameOrEmail: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user:  { userId: string; userName: string; email: string; roles: string[] };
}
export interface StoredUser {
  userId:   string;
  userName: string;
  email:    string;
  roles:    string[];
}

export interface Learner {
  learnerId?: string;
  userName: string;
  email: string;
   password?: string;  // optional on read, required on create
  profilePicture?: string;
  statusId: number;
  firstName: string;
  lastName: string;
   dateOfBirth: string, // ✅ as string
  gender: string;
  address: string;
  homeLanguage: string;
  curriculum: string;
  classId: number;
  guardian: Guardian;
  diagnosis: Diagnosis;
}

export interface Guardian {
    id?: number; 
  name: string;
  occupation: string;
  physicalAddress: string;
  postalAddress: string;
  workPhoneNumber: string;
  cellPhoneNumber: string;
}

export interface TeacherDto {
  userId: string;
  firstName: string;
  lastName: string;
  gradeId: number | null;
  classId: number | null;
}

export interface Employee {
  userId?: string;
  userName?: string;
  passwordHash?: string;
  email: string;
  profilePicture?: string;
  statusId: number;

  status: {
    statusId: number;
    name: string;
    description: string;
  };

  userRoles?: {
    userId?: string;
    roleId: number;
    role?: {
      roleId: number;
      roleName: string;
      description?: string;
      userRoles?: any[]; // Optional nested structure; you can refine if needed
    };
  }[];

  identityNumber?: number;
  firstName: string;
  lastName: string;
  gender?: string;
  dateOfBirth?: Date | string;
  address?: string;
  hiredate?: Date | string;
  employeeType?: string;
  qualification?: string;

  // Optional frontend-specific fields
  roles?: string[];
  statusName?: string;
}
// DTO for creation
export interface CreateEmployeeDto {
  firstName: string;
  lastName: string;
  identityNumber?: number;
  email: string;
  gender: string;
  dateOfBirth: string;
  address: string;
  hireDate: string;
  employeeType: string;
  qualification: string;
  statusId: number;
  roleId: number;
  userName?: string;
  password?: string;
  TeacherDepartment?: string;
  TherapistSpecialisation?: string;
  AdminPosition?: string;
}
export interface UpdateEmployeeDto {
  userId:         string;
  identityNumber: number;
  firstName:      string;
  lastName:       string;
  gender?:        string;
  dateOfBirth?:   string;  // ISO date string
  address?:       string;
  hiredate?:      string;  // ISO date string
  employeeType?:  string;
  qualification?: string;
  email?:         string;
  userName?:      string;
  profilePicture?: string;
  statusId:       number;
  roleIds:        number[]; // ← send only the IDs
}

export interface TherapistDto {
  userId:        string;
  firstName:     string;
  lastName:      string;
  specialisation: string;
  gradeId:       number;
  classId:       number;
}