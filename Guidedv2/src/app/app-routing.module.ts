import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
//Home and landing page components
import { LayoutComponent as HomeLayoutComponent } from './home/layout/layout.component';
import { HomeComponent } from './home/home/home.component';
import { LoginComponent } from './home/login/login.component';
import { AboutComponent } from './home/about/about.component';  
import { ContactComponent } from './home/contact/contact.component';
import { ForgotPasswordComponent } from './home/forgot-password/forgot-password.component';

//admin components
import { LayoutComponent as AdminLayoutComponent } from './admin/layout/layout.component';
//admin employee component section 
import { EmployeesComponent as AdminEmployeeComponent } from './admin/employees/employees.component';
import { AddemployeeComponent as AdminAddEmployee } from './admin/employees/addemployee/addemployee.component'; 
import { EditemployeeComponent as AdminEditEmployee } from './admin/employees/editemployee/editemployee.component';
//admin learner component section
import { LearnersComponent as AdminLearnerComponent } from './admin/learners/learners.component';
import { AddlearnerComponent as AdminAddLearner }  from './admin/learners/addlearner/addlearner.component';
import { EditlearnerComponent as AdminEditLearner } from './admin/learners/editlearner/editlearner.component';
import { EditfileComponent as AdminEditMedicalFile } from './admin/learners/editfile/editfile.component';
import { AddfileComponent as AdminAddMedicalFile } from './admin/learners/addfile/addfile.component';
import { FileComponent as AdminViewMedicalFile  } from './admin/learners/file/file.component';

import { MedicationComponent as AdminMedicationComponent } from './admin/medication/medication.component';
import { MedicationComponent as NurseMedicationComponent } from './nurse/medication/medication.component';

import { TherapyComponent as AdminTherapyComponent } from './admin/therapy/therapy.component';  
import { PlanComponent } from './admin/therapy/plan/plan.component';
import { AddplanComponent } from './teacher/addplan/addplan.component';
import { EditplanComponent } from './teacher/editplan/editplan.component';

import { AcademicComponent as AdminAcademicComponent } from './admin/academic/academic.component';
import { EquipmentComponent } from './admin/equipment/equipment.component';
import { OrderComponent   } from './admin/equipment/order/order.component';

import { LayoutComponent as TeacherLayoutComponent } from './teacher/layout/layout.component';
import { ClassListComponent } from './teacher/class-list/class-list.component';
import { LessonPlanComponent } from './teacher/lesson-plan/lesson-plan.component';
import { IepComponent } from './teacher/iep/iep.component';
import { IepaddComponent } from './teacher/iepadd/iepadd.component';
import { IepeditComponent } from './teacher/iepedit/iepedit.component';
import { ScheduleComponent } from './teacher/schedule/schedule.component';
import { ScheduleModalComponent } from './teacher/schedule/schedule-modal/schedule-modal.component';
import { LessonPlanDetailsComponent } from './teacher/lesson-plan/lesson-plan-details/lesson-plan-details.component';


import { LayoutComponent as TherapistLayoutComponent } from './therapist/layout/layout.component';
import { LayoutComponent as NurseLayoutComponent } from './nurse/layout/layout.component';
import { LayoutComponent as GuardianLayoutComponent } from './guardian/layout/layout.component';
import { FeedbackComponent } from './guardian/feedback/feedback.component';
import { EquipmentissueComponent } from './guardian/equipmentissue/equipmentissue.component';

import { LayoutComponent as MaintenanceLayoutComponent } from './maintenance/layout/layout.component';
import { DashboardComponent as AdminDashboardComponent } from './admin/dashboard/dashboard.component';
import { DashboardComponent as TeacherDashboardComponent } from './teacher/dashboard/dashboard.component';
import { DashboardComponent as TherapistDashboardComponent } from './therapist/dashboard/dashboard.component';
import { DashboardComponent as NurseDashboardComponent } from './nurse/dashboard/dashboard.component';
import { DashboardComponent as GuardianDashboardComponent } from './guardian/dashboard/dashboard.component';
import { DashboardComponent as MaintenanceDashboardComponent } from './maintenance/dashboard/dashboard.component';

import { OrderListComponent as EquipmentOrderListComponent } from './admin/equipment/order/order-list/order-list.component';
import { LearnerPrescriptionNotesComponent } from './nurse/medication/learner-prescription-notes/learner-prescription-notes.component';
import { LearnermedicationComponent } from './nurse/medication/learnermedication/learnermedication.component';
import { ArchiveComponent } from './admin/archive/archive.component';
import { ReportComponent as AdminReportComponent } from './admin/report/report.component';
import { PrescriptionNotesComponent } from './guardian/prescription-notes/prescription-notes.component';
import { LearnerRoutineComponent } from './guardian/learner-routine/learner-routine.component';
import { LearnerMedicationLevelsComponent } from './guardian/learner-medication-levels/learner-medication-levels.component';

import { MedicationReportComponent } from './reports/medication-report/medication-report.component';
import { ResourceManagementReportComponent } from './reports/medication-report/resource-management-report/resource-management-report.component';
import { EquipmentConditionReportComponent } from './reports/medication-report/equipment-condition-report/equipment-condition-report.component';

import { ClassComponent } from './admin/academic/class/class.component';
import { ReportComponent as GuardianReportComponent } from './guardian/report/report.component';
import { ReportComponent as NurseReportComponent } from './nurse/report/report.component';
import { ReportComponent as TeacherReportComponent } from './teacher/report/report.component';




const routes: Routes = [
  //landing page
  { path: '', redirectTo: '/home', pathMatch: 'full' }, 
  { path: 'reports/medication', component: MedicationReportComponent },
  { path: 'reports/resource-management', component: ResourceManagementReportComponent },
  { path: 'reports/equipment-condition', component: EquipmentConditionReportComponent },
      
  // Define components from admin view here
  {
    path: 'admin',
    component: AdminLayoutComponent,
    children: [
      {path: '', component: AdminDashboardComponent}, // Default route for admin
      { path: 'dashboard', component: AdminDashboardComponent }, // Dashboard component in admin
      { path: 'learners', component: AdminLearnerComponent }, // Learners component in admin
      {path: 'learners/addlearner', component: AdminAddLearner }, // Add learner component in admin
      {path: 'learners/editlearner/:id', component: AdminEditLearner }, // Edit learner component in admin
      {path: 'learners/:id/file/add', component: AdminAddMedicalFile }, // Add medical file component in admin
      {path: 'learners/:id/file/edit', component: AdminEditMedicalFile }, // Edit medical file component in admin
      {path: 'learners/:id/file', component: AdminViewMedicalFile }, // View medical file component in admin
      {path: 'employees', component: AdminEmployeeComponent }, // Employees component in admin
      {path: 'employees/addemployee', component: AdminAddEmployee }, // Add employee component in admin
      {path: 'editemployee/:id', component: AdminEditEmployee }, // Edit employee component in admin
      { path: 'medication', component: AdminMedicationComponent }, // Medication component in admin
      { path: 'therapy', component: AdminTherapyComponent }, // Therapy component in admin
      {path: 'therapy/plan', component: PlanComponent }, // Therapy plan component in admin
        {path: 'therapy/add', component: AddplanComponent }, // Add therapy plan component in admin
        {path: 'therapy/edit/:id', component: EditplanComponent }, // Edit therapy plan component in admin
      { path: 'academic', component: AdminAcademicComponent }, // Academic component in admin
        { path: 'academic/class', component: ClassComponent }, // Class component in admin
      { path: 'equipment', component: EquipmentComponent }, // Equipment component in admin
      { path: 'order/:orderType', component: OrderComponent }, // Order equipment component in admin
      { path: 'equipment/order/order-list', component: EquipmentOrderListComponent }, // Order list component in admin
      { path: 'archive', component: ArchiveComponent }, // Archive component in admin
      { path: 'reports', component: AdminReportComponent }, // Reports component in admin
      { path: 'reports/medication', component: MedicationReportComponent },
      { path: 'reports/resource-management', component: ResourceManagementReportComponent },
      {
    path: 'learners/assign/:classId',
    component: AdminLearnerComponent
  },
      

    ]
  },
  //Define components from teacher view here
  {
    path: 'teacher',
    component: TeacherLayoutComponent,
    children: [
      {path: '', component: TeacherDashboardComponent}, // Default route for teacher
      { path: 'dashboard', component: TeacherDashboardComponent },
      { path: 'class-list', component: ClassListComponent }, // Class list component in teacher
      { path: 'lesson-plan', component: LessonPlanComponent }, // Lesson plan component in teacher
      { path: 'lesson-plan/add', component: AddplanComponent }, // Add lesson plan component in teacher
      { path: 'lesson-plan/edit/:id', component: EditplanComponent }, // Edit lesson plan component in teacher
      { path: 'IEP', component: IepComponent }, // Individualized Education Plan component in teacher
      { path: 'IEP/add', component: IepaddComponent }, // Add IEP component in teacher
      { path: 'IEP/edit/:id', component: IepeditComponent }, // Edit IEP component in teacher
      { path: 'schedules', component: ScheduleComponent }, // Schedule component in teacher
      { path: 'schedulemodal', component: ScheduleModalComponent }, // Schedule modal component in teacher
      { path: 'lesson-plan/details/:id', component: LessonPlanDetailsComponent }, // Lesson plan details component in teacher
      { path: 'reports', component: TeacherReportComponent }, // Reports component in teacher

      
      // Add more teacher routes as needed
    ]
  },
  //Define components from therapist view here
  {
    path: 'therapist',
    component: TherapistLayoutComponent,
    children: [
      {path: '', component: TherapistDashboardComponent}, // Default route for therapist
      { path: 'dashboard', component: TherapistDashboardComponent },
    ]
  },
  //Define components from nurse view here
  {
    path: 'nurse',
    component: NurseLayoutComponent,
    children: [
      {path: '', component: NurseDashboardComponent}, // Default route for nurse
      { path: 'dashboard', component: NurseDashboardComponent },
      { path: 'medication', component: NurseMedicationComponent }, // Learners component in nurse
      { path: 'learners/:id/prescription-notes', component: LearnerPrescriptionNotesComponent },
      { path: 'medication/learner-medication', component: LearnermedicationComponent },
      { path: 'reports', component: NurseReportComponent }, // Reports component in nurse

    ]
  },
  //Define components from guardian view here
  {
    path: 'guardian',
    component: GuardianLayoutComponent,
    children: [
      {path: '', component: GuardianDashboardComponent}, // Default route for guardian
      { path: 'dashboard', component: GuardianDashboardComponent },
      { path: 'feedback', component: FeedbackComponent }, // Feedback component in guardian
      { path: 'equipmentissue', component: EquipmentissueComponent }, // Equipment issue component in guardian
      { path: 'prescription-notes', component: PrescriptionNotesComponent }, // Prescription notes component in guardian
      { path: 'learners-routine', component: LearnerRoutineComponent }, // routine  for specific learner
      { path: 'learner-medication-levels', component: LearnerMedicationLevelsComponent }, // Medication levels for specific learner
      { path: 'reports', component: GuardianReportComponent }, // Reports component in guardian
      
    ]
  },
  //Define components from maintenance personnel view here
  {
    path: 'maintenance',
    component: MaintenanceLayoutComponent,
    children: [
      {path: '', component: MaintenanceDashboardComponent}, // Default route for maintenance
      { path: 'dashboard', component: MaintenanceDashboardComponent },
    ]
  },
  //Define components from landing page here(pages you see before login) 
  {
    path: 'home',
    component: HomeLayoutComponent,
    children: [
      {path: '', component: HomeComponent}, // Default route for home
      { path: 'home', component: HomeComponent },
      {path: 'login', component: LoginComponent },
      { path: 'about', component: AboutComponent },
      { path: 'contact', component: ContactComponent },
      {path: 'forgot-password', component: ForgotPasswordComponent }, // Forgot password component

    ]
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
