import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
//Home and landing page components
import { LayoutComponent as HomeLayoutComponent } from './home/layout/layout.component';
import { HomeComponent } from './home/home/home.component';
import { LoginComponent } from './home/login/login.component';
import { AboutComponent } from './home/about/about.component';  
import { ContactComponent } from './home/contact/contact.component';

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
import { TherapyComponent as AdminTherapyComponent } from './admin/therapy/therapy.component';
import { AcademicComponent as AdminAcademicComponent } from './admin/academic/academic.component';

import { LayoutComponent as TeacherLayoutComponent } from './teacher/layout/layout.component';
import { LayoutComponent as TherapistLayoutComponent } from './therapist/layout/layout.component';
import { LayoutComponent as NurseLayoutComponent } from './nurse/layout/layout.component';
import { LayoutComponent as GuardianLayoutComponent } from './guardian/layout/layout.component';
import { LayoutComponent as MaintenanceLayoutComponent } from './maintenance/layout/layout.component';
import { DashboardComponent as AdminDashboardComponent } from './admin/dashboard/dashboard.component';
import { DashboardComponent as TeacherDashboardComponent } from './teacher/dashboard/dashboard.component';
import { DashboardComponent as TherapistDashboardComponent } from './therapist/dashboard/dashboard.component';
import { DashboardComponent as NurseDashboardComponent } from './nurse/dashboard/dashboard.component';
import { DashboardComponent as GuardianDashboardComponent } from './guardian/dashboard/dashboard.component';
import { DashboardComponent as MaintenanceDashboardComponent } from './maintenance/dashboard/dashboard.component';

const routes: Routes = [
  //landing page
  { path: '', redirectTo: '/home', pathMatch: 'full' }, 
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
      { path: 'employees', component: AdminEmployeeComponent }, // Employees component in admin
        {path: 'employees/addemployee', component: AdminAddEmployee }, // Add employee component in admin
        {path: 'editemployee/:id', component: AdminEditEmployee }, // Edit employee component in admin
      { path: 'medication', component: AdminMedicationComponent }, // Medication component in admin
      { path: 'therapy', component: AdminTherapyComponent }, // Therapy component in admin
      {path: 'academic', component: AdminAcademicComponent }, // Academic component in admin

    ]
  },
  //Define components from teacher view here
  {
    path: 'teacher',
    component: TeacherLayoutComponent,
    children: [
      {path: '', component: TeacherDashboardComponent}, // Default route for teacher
      { path: 'dashboard', component: TeacherDashboardComponent },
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
    ]
  },
  //Define components from guardian view here
  {
    path: 'guardian',
    component: GuardianLayoutComponent,
    children: [
      {path: '', component: GuardianDashboardComponent}, // Default route for guardian
      { path: 'dashboard', component: GuardianDashboardComponent },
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

    ]
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
