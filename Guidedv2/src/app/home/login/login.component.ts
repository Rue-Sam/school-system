import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LoginDto } from '../../models/user';
import { UserService } from '../../services/user.service';
import Swal from 'sweetalert2';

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

  errormessage = '';

  constructor(
    private userService: UserService,
    private router: Router
  ) { }

  onSubmit() {
    this.userService.login(this.loginData).subscribe({
      next: (response) => {
        this.userService.saveToken(response.token);
        this.userService.saveUser(response.user);
        console.log('Login successful, Role:', response.user?.roles?.[0]); // Log the token
        const role = response.user?.roles?.[0]; // Adjust property as needed
        console.log('User role:', role);
        if (role === 'Admin') {
          Swal.fire({
            icon: 'success',
            title: 'Login Successful',
            text: 'Welcome to the Admin Dashboard!'
          });
          this.router.navigate(['/admin/dashboard']);
        } else if (role === 'Therapist') {
          Swal.fire({
            icon: 'success',
            title: 'Login Successful',
            text: 'Welcome to the Therapist Dashboard!'
          });
          console.log('Therapist role detected');
          this.router.navigate(['/therapy/dashboard']);
        } else if (role === 'nurse') {
          this.router.navigate(['/nurse/dashboard']);
        } else {
          Swal.fire({
            icon: 'question',
            title: 'Error with account',
            text: 'contact your admin, there is a roles error with your account'
          }); // fallback
        }
      },
      error: (error) => {
        Swal.fire({
          icon: 'error',
          title: 'Login Failed',
          text: error.error?.message || 'Invalid username or password'
        });
        console.log('Login error:', error);
        this.errormessage = error.error?.message || 'Login failed';
      }
    });
  }

}
