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
    statusId: 1,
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


  constructor(private employeeService: EmployeeService, private router: Router) {}

  ngOnInit(): void {
    this.employeeService.getRoles().subscribe(data => this.roles = data);
    this.employeeService.getStatuses().subscribe(data => this.statuses = data);
  }

  submit(): void {
    this.employeeService.addEmployee(this.newEmployee).subscribe({
      next: () => {
        Swal.fire({
                title: 'Employee added successfully',});
        this.router.navigate(['/a-employees']);
      },
     error: err => {
      // dump the raw HTTP error
      console.error('Add Employee error status:', err.status);
      console.error('Error headers:', err.headers);
      console.error('Error body:', err.error);
      // try to pull out a JSON message if present
      let serverMsg = '';
      if (err.error?.message) {
        serverMsg = err.error.message;
      } else {
        serverMsg = JSON.stringify(err.error) || err.message;
      }
      alert(`Failed to add employee (HTTP ${err.status}):\n${serverMsg}`);
    }
  });
}

  cancel(): void {
    this.router.navigate(['/a-employees']);
  }
}