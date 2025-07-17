import { NgModule } from '@angular/core';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule,  ReactiveFormsModule } from '@angular/forms';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { Route } from '@angular/router';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';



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
import { MedicationComponent } from './admin/medication/medication.component';
import { TherapyComponent } from './admin/therapy/therapy.component';
import { AcademicComponent } from './admin/academic/academic.component';
import { HttpClient } from '@angular/common/http';
import { AddlearnerComponent } from './admin/learners/addlearner/addlearner.component';
import { EditlearnerComponent } from './admin/learners/editlearner/editlearner.component';
import { AddfileComponent } from './admin/learners/addfile/addfile.component';
import { EditfileComponent } from './admin/learners/editfile/editfile.component';
import { FileComponent } from './admin/learners/file/file.component';
import { EditemployeeComponent } from './admin/employees/editemployee/editemployee.component';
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
import { OrderComponent as EquipmentOrderComponent } from './admin/equipment/order/order.component';
import { EquipmentModalComponent } from './admin/equipment/equipment-modal/equipment-modal.component';
import { MedicationModalComponent } from './admin/medication/medication-modal/medication-modal.component';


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
    MedicationComponent,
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
    EquipmentOrderComponent,
    EquipmentModalComponent,
    MedicationModalComponent,
   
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
    NgbModule
  ],
  providers: [
    provideClientHydration(withEventReplay()),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: UserInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
