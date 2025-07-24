import { NgModule } from '@angular/core';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule,  ReactiveFormsModule } from '@angular/forms';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { Route } from '@angular/router';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HttpClientModule, HTTP_INTERCEPTORS, provideHttpClient, withFetch } from '@angular/common/http';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { NgChartsModule } from 'ng2-charts';
import { CommonModule } from '@angular/common';



import { UserInterceptor } from './user.interceptor';
import { LayoutComponent as AdminLayoutComponent } from './admin/layout/layout.component';
import { LayoutComponent as TeacherLayoutComponent } from './teacher/layout/layout.component';
import { LayoutComponent as TherapistLayoutComponent } from './therapist/layout/layout.component';
import { LayoutComponent as NurseLayoutComponent } from './nurse/layout/layout.component';
import { LayoutComponent as GuardianLayoutComponent } from './guardian/layout/layout.component';
import { LayoutComponent as MaintenanceLayoutComponent } from './maintenance/layout/layout.component';
import { LayoutComponent as HomeLayoutComponent } from './home/layout/layout.component';
import { DashboardComponent as AdminDashboardComponent } from './admin/dashboard/dashboard.component';
import { DashboardComponent as TeacherDashboardComponent } from './teacher/dashboard/dashboard.component';
import { DashboardComponent as TherapistDashboardComponent } from './therapist/dashboard/dashboard.component';
import { DashboardComponent as NurseDashboardComponent } from './nurse/dashboard/dashboard.component';
import { DashboardComponent as GuardianDashboardComponent } from './guardian/dashboard/dashboard.component';
import { DashboardComponent as MaintenanceDashboardComponent } from './maintenance/dashboard/dashboard.component';
import { HomeComponent } from './home/home/home.component';
import { AboutComponent } from './home/about/about.component';
import { ContactComponent } from './home/contact/contact.component';
import { LoginComponent } from './home/login/login.component';
import { LearnersComponent } from './admin/learners/learners.component';
import { EmployeesComponent } from './admin/employees/employees.component';
import { MedicationComponent as AdminMedicationComponent } from './admin/medication/medication.component';
import { MedicationComponent as NurseMedicationComponent } from './nurse/medication/medication.component';
import { TherapyComponent } from './admin/therapy/therapy.component';
import { AcademicComponent } from './admin/academic/academic.component';
import { HttpClient } from '@angular/common/http';
import { AddlearnerComponent } from './admin/learners/addlearner/addlearner.component';
import { EditlearnerComponent } from './admin/learners/editlearner/editlearner.component';
import { AddfileComponent } from './admin/learners/addfile/addfile.component';
import { EditfileComponent } from './admin/learners/editfile/editfile.component';
import { FileComponent } from './admin/learners/file/file.component';
import { EditemployeeComponent} from './admin/employees/editemployee/editemployee.component';
import { AddemployeeComponent } from './admin/employees/addemployee/addemployee.component';
import { ClassListComponent } from './teacher/class-list/class-list.component';
import { LessonPlanComponent } from './teacher/lesson-plan/lesson-plan.component';
import { AddplanComponent } from './teacher/addplan/addplan.component';
import { EditplanComponent } from './teacher/editplan/editplan.component';
import { IepComponent } from './teacher/iep/iep.component';
import { IepaddComponent } from './teacher/iepadd/iepadd.component';
import { IepeditComponent } from './teacher/iepedit/iepedit.component';
import { ScheduleComponent } from './teacher/schedule/schedule.component';
import { ScheduleModalComponent } from './teacher/schedule/schedule-modal/schedule-modal.component';
import { LessonPlanDetailsComponent } from './teacher/lesson-plan/lesson-plan-details/lesson-plan-details.component';
import { FeedbackComponent } from './guardian/feedback/feedback.component';
import { EquipmentissueComponent } from './guardian/equipmentissue/equipmentissue.component';
import { EquipmentComponent } from './admin/equipment/equipment.component';
import { OrderComponent  } from './admin/equipment/order/order.component';
import { EquipmentModalComponent } from './admin/equipment/equipment-modal/equipment-modal.component';
import { MedicationModalComponent as AdminMedicationModalComponent } from './admin/medication/medication-modal/medication-modal.component';
import { MedicationModalComponent as NurseMedicationModalComponent } from './nurse/medication/medication-modal/medication-modal.component';
import { LearnermedicationComponent } from './nurse/medication/learnermedication/learnermedication.component';
import { OrderListComponent } from './admin/equipment/order/order-list/order-list.component';
import { LearnerPrescriptionNotesComponent } from './nurse/medication/learner-prescription-notes/learner-prescription-notes.component';
import { ArchiveComponent } from './admin/archive/archive.component';
import { ReportComponent as AdminReportComponent } from './admin/report/report.component';
import { PrescriptionNotesComponent } from './guardian/prescription-notes/prescription-notes.component';
import { LearnerRoutineComponent } from './guardian/learner-routine/learner-routine.component';
import { LearnerMedicationLevelsComponent } from './guardian/learner-medication-levels/learner-medication-levels.component';
import { MedicationReportComponent } from './reports/medication-report/medication-report.component';
import { ReportComponent } from './guardian/report/report.component';
import { ReportComponent as TeacherReportComponent } from './teacher/report/report.component';
import { ReportComponent as NurseReportComponent } from './nurse/report/report.component';
import { ClassComponent } from './admin/academic/class/class.component';
import { ResourceManagementReportComponent } from './reports/medication-report/resource-management-report/resource-management-report.component';
import { EquipmentConditionReportComponent } from './reports/medication-report/equipment-condition-report/equipment-condition-report.component';

import { ForgotPasswordComponent } from './home/forgot-password/forgot-password.component';
import { UpdatePasswordComponent } from './home/update-password/update-password.component';
import { ConsultationComponent } from './therapist/consultation/consultation.component';
import { ConNotesComponent } from './therapist/record-con-notes/con-notes.component';
import { UpdateConsultationComponent } from './therapist/update-consultation/update-consultation.component';
import { PlanComponent } from './admin/therapy/plan/plan.component';
import { GradeComponent } from './admin/academic/grade/grade.component';
import { LessonplanComponent } from './admin/academic/lessonplan/lessonplan.component';
import { SubjectComponent } from './admin/academic/subject/subject.component';


@NgModule({
  declarations: [
    AdminLayoutComponent,
    TeacherLayoutComponent,
    TherapistLayoutComponent,
    NurseLayoutComponent,
    GuardianLayoutComponent,
    MaintenanceLayoutComponent,
    HomeLayoutComponent,
    AdminDashboardComponent,
    TeacherDashboardComponent,
    TherapistDashboardComponent,
    NurseDashboardComponent,
    GuardianDashboardComponent,
    MaintenanceDashboardComponent,
    HomeComponent,
    AboutComponent,
    ContactComponent,
    AppComponent,
    LoginComponent,
    LearnersComponent,
    EmployeesComponent,
    AdminMedicationComponent,
    NurseMedicationComponent,
    TherapyComponent,
    AcademicComponent,
    AddlearnerComponent,
    EditlearnerComponent,
    AddfileComponent,
    EditfileComponent,
    FileComponent,
    EditemployeeComponent,
    AddemployeeComponent,
    ClassListComponent,
    LessonPlanComponent,
    AddplanComponent,
    EditplanComponent,
    IepComponent,
    IepaddComponent,
    IepeditComponent,
    ScheduleComponent,
    ScheduleModalComponent,
    LessonPlanDetailsComponent,
    FeedbackComponent,
    EquipmentissueComponent,
    EquipmentComponent,
    OrderComponent,
    EquipmentModalComponent,
    AdminMedicationModalComponent,
    NurseMedicationModalComponent,
    LearnermedicationComponent,
    OrderListComponent,
    LearnerPrescriptionNotesComponent,
    ArchiveComponent,
    AdminReportComponent,
    PrescriptionNotesComponent,
    LearnerRoutineComponent,
    LearnerMedicationLevelsComponent,
    MedicationReportComponent,
    ReportComponent,
    ClassComponent,
    ResourceManagementReportComponent,
    EquipmentConditionReportComponent,
    TeacherReportComponent,
    NurseReportComponent,
    ForgotPasswordComponent,
    UpdatePasswordComponent,
    ConsultationComponent,
    ConNotesComponent,
    UpdateConsultationComponent,
    PlanComponent,
    GradeComponent,
    LessonplanComponent,
    SubjectComponent
   
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    BrowserAnimationsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
     ReactiveFormsModule,
    MatButtonModule, 
    CalendarModule.forRoot({ provide: DateAdapter, useFactory: adapterFactory }),
    HttpClientModule,
    NgbModule,
    NgChartsModule,
    CommonModule
  ],
  providers: [
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch()),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: UserInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
