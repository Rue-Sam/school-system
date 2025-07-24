import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EmployeeService } from '../../../services/employee.service';
import { CreateEmployeeDto } from '../../../models/user';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-addemployee',
  standalone: false,
  templateUrl: './addemployee.component.html',
  styleUrl: './addemployee.component.scss'
})
export class AddemployeeComponent implements OnInit {
  newEmployee: CreateEmployeeDto = {
    firstName: '',
    lastName: '',
    identityNumber: 0,
    email: '',
    gender: '',
    dateOfBirth: '',
    address: '',
    hireDate: '',
    employeeType: '',
    qualification: '',
    statusId: 0,
    roleId: 0,
    userName: '',
    password: '',
    TeacherDepartment: '',
    TherapistSpecialisation: '',
    AdminPosition: ''
  };

  today = new Date().toISOString().split('T')[0];
  roles: any[] = [];
  statuses: any[] = [];

  // Date validation properties
  maxDateOfBirth: string; // Maximum DOB (18 years ago from today)
  minHireDate: string; // Minimum hire date (date of birth)

  constructor(private employeeService: EmployeeService, private router: Router) {
    // Calculate maximum date of birth (18 years ago from today)
    const eighteenYearsAgo = new Date();
    eighteenYearsAgo.setFullYear(eighteenYearsAgo.getFullYear() - 18);
    this.maxDateOfBirth = eighteenYearsAgo.toISOString().split('T')[0];
    
    // Initialize minimum hire date to empty (will be set when DOB is selected)
    this.minHireDate = '';
  }

  ngOnInit(): void {
    console.log('Loading roles and statuses...');
    
    this.employeeService.getRoles().subscribe({
      next: (data) => {
        console.log('Roles loaded:', data);
        this.roles = data;
      },
      error: (err) => {
        console.error('Error loading roles:', err);
      }
    });
    
    this.employeeService.getStatuses().subscribe({
      next: (data) => {
        console.log('Statuses loaded:', data);
        this.statuses = data;
      },
      error: (err) => {
        console.error('Error loading statuses:', err);
      }
    });
  }

  // Handle date of birth change
  onDateOfBirthChange(): void {
    if (this.newEmployee.dateOfBirth) {
      // Set minimum hire date to the date of birth
      this.minHireDate = this.newEmployee.dateOfBirth;
      
      // If current hire date is before DOB, clear it
      if (this.newEmployee.hireDate && this.newEmployee.hireDate < this.newEmployee.dateOfBirth) {
        this.newEmployee.hireDate = '';
        Swal.fire({
          icon: 'warning',
          title: 'Invalid Hire Date',
          text: 'Hire date has been cleared because it was before the date of birth.',
          timer: 3000
        });
      }
    } else {
      this.minHireDate = '';
    }
  }

  // Validate dates before submission
  validateDates(): boolean {
    // Check if date of birth makes employee at least 18 years old
    if (this.newEmployee.dateOfBirth) {
      var dob = new Date(this.newEmployee.dateOfBirth);
      var today = new Date();
      var age = today.getFullYear() - dob.getFullYear();
      var monthDiff = today.getMonth() - dob.getMonth();
      
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
        age--;
      }
      
      if (age < 18) {
        Swal.fire({
          icon: 'error',
          title: 'Invalid Date of Birth',
          text: 'Employee must be at least 18 years old.'
        });
        return false;
      }
    }

    // Check if hire date is after date of birth
    if (this.newEmployee.dateOfBirth && this.newEmployee.hireDate) {
      if (this.newEmployee.hireDate < this.newEmployee.dateOfBirth) {
        Swal.fire({
          icon: 'error',
          title: 'Invalid Hire Date',
          text: 'Hire date cannot be before the date of birth.'
        });
        return false;
      }
    }

    return true;
  }

  submit(): void {
    console.log('Submitting new employee:', this.newEmployee);
    // Validate dates before submitting
    if (!this.validateDates()) {
      console.error('Date validation failed. Submission aborted.');
      return;
    }
    console.log('Adding employee with profile:', this.newEmployee);
    this.employeeService.addEmployeeWithProfile(this.newEmployee).subscribe({
      next: () => {
        Swal.fire({
          title: 'Employee added successfully',
          icon: 'success'
        });
        this.router.navigate(['admin/employees']);
      },
      error: err => {
        console.error('Add Employee error status:', err.status);
        console.error('Error headers:', err.headers);
        console.error('Error body:', err.error);
        
        let serverMsg = '';
        if (err.error?.message) {
          serverMsg = err.error.message;
        } else {
          serverMsg = JSON.stringify(err.error) || err.message;
        }
        
        Swal.fire({
          icon: 'error',
          title: 'Failed to Add Employee',
          text: `HTTP ${err.status}: ${serverMsg}`
        });
      }
    });
  }

  cancel(): void {
    this.router.navigate(['admin/employees']);
  }

  // Add getter methods for cleaner template logic
  onRoleChange(event: any) {
    this.newEmployee.roleId = parseInt(event.target.value);
    console.log('Role changed to:', this.newEmployee.roleId, typeof this.newEmployee.roleId);
  }

  get isAdmin(): boolean {
    return this.newEmployee.roleId === 1;
  }

  get isTeacher(): boolean {
    return this.newEmployee.roleId === 2;
  }

  get isTherapist(): boolean {
    return this.newEmployee.roleId === 6;
  }

  get showDynamicFields(): boolean {
    return this.isAdmin || this.isTeacher || this.isTherapist;
  }
}