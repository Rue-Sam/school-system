import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { Route } from '@angular/router';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HttpClientModule } from '@angular/common/http';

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
    AddemployeeComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
