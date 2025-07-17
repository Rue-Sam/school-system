import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LoginDto, Learner, Employee } from '../../models/user';
import { UserService } from '../../services/user.service';
import Swal from 'sweetalert2';
import { LearnerService } from '../../services/learner.service';
import { EmployeeService } from '../../services/employee.service';
import { getUserRoleFromToken } from '../../teacher/token.utils';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})

export class LoginComponent {
  loginData = {
    usernameOrEmail: '',
    password: ''
  };

  loggedlearner: Learner | null = null;
  loggedEmployee: Employee | null = null;

  errormessage = '';

  constructor(
    private userService: UserService,
    private router: Router,
    private learnerService: LearnerService,
    private employeeService: EmployeeService
  ) { }

  onSubmit() {
    this.userService.login(this.loginData).subscribe({
      next: (response) => {
        this.userService.saveToken(response.token);
        this.userService.saveUser(response.user);

       const role = getUserRoleFromToken();
        const userId = response.user?.id || response.user?.userId; // Adjust as needed

        if (role === 'Learner') {
          this.learnerService.getLearnerById(userId).subscribe(learner => {
            this.loggedlearner = learner;
            localStorage.setItem('loggedlearner', JSON.stringify(learner));
            // Navigate after storing
            Swal.fire({
              position: "top-end",
              icon: 'success',
              text: 'welcome guardian of' + this.loggedlearner?.firstName ,
              timer: 1800, 
              timerProgressBar: true,
              showConfirmButton: false,
            });
            this.router.navigate(['guardian']);
          });
        } else {
          this.employeeService.getEmployeeById(userId).subscribe(employee => {
            this.loggedEmployee = employee;
            localStorage.setItem('loggedemployee', JSON.stringify(employee));
            // Navigate after storing
            Swal.fire({
              position: "top-end",
              icon: 'success',
              text: 'welcome ' + this.loggedEmployee?.firstName,
              timer: 1800, 
              timerProgressBar: true,
              showConfirmButton: false,
            });
            // Route based on role
            if (role === 'Admin') this.router.navigate(['admin']);
            else if (role === 'Therapist') this.router.navigate(['therapist']);
            else if (role === 'Nurse') this.router.navigate(['nurse']);
            else if (role === 'Maintenance') this.router.navigate(['maintenance']);
            else if (role === 'Teacher') this.router.navigate(['teacher']);
            
            else this.router.navigate(['/']);
          });
        }
      },
      error: (error) => {
        Swal.fire({
          icon: 'error',
          title: 'Login Failed',
          text: error.error?.message || 'Invalid username or password'
        });
        this.errormessage = error.error?.message || 'Login failed';
      }
    });
  }

}
