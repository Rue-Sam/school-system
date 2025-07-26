import { Component, OnInit } from '@angular/core';
import { Employee,CreateEmployeeDto   } from '../../models/user';
import { EmployeeService } from '../../services/employee.service';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { UserService } from '../../services/user.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-employees',
  standalone: false,
  templateUrl: './employees.component.html',
  styleUrl: './employees.component.scss'
})
export class EmployeesComponent implements OnInit {
  activeRoute: string = 'employees';
  userRole: string = '';
  userName: string = '';

  employees: Employee[] = [];
  pagedEmployees: Employee[] = [];
  filteredEmployees: Employee[] = [];
  

  searchTerm: string = '';
  selectedStatus: string = '';
  selectedRole: string = '';
  pageSize: number = 10;
  currentPage: number = 1;
  totalPages: number = 1;

  selectedEmployee: Employee | null = null;
  constructor(public userService: UserService, private employeeService: EmployeeService, private router: Router) {}

  ngOnInit(): void {
    this.fetchEmployees();
      const user = this.userService.getUser();
  if (user) {
    this.userName = user.userName;
    this.userRole = user.roles?.[0] || '';
  }
  }

  fetchEmployees(): void {
    this.employeeService.getEmployees().subscribe({
  next: (data) => {
    this.employees = (data ?? []).map(emp => ({
      ...emp,
      roles: Array.isArray(emp.userRoles)
        ? emp.userRoles.map(r => r?.role?.roleName).filter((name): name is string => !!name)
        : [],
      statusName: emp.status?.name ?? 'Unknown'
    }));
       
        this.applyFilter();
      },
      error: () => alert('Failed to load employees')
    });
  }

  goToAddEmployee(): void {
    this.selectedEmployee = null;
  }

  toggleEmployeeSelection(employee: Employee): void {
    this.selectedEmployee = this.selectedEmployee === employee ? null : employee;
  }

  applyFilter(): void {
    this.filteredEmployees = this.employees.filter(emp =>
      (!this.selectedStatus || emp.statusName === this.selectedStatus) &&
    (!this.selectedRole || emp.roles?.includes(this.selectedRole)) &&
      (!this.searchTerm ||
        (emp.firstName + ' ' + emp.lastName).toLowerCase().includes(this.searchTerm.toLowerCase()))
    );
    this.totalPages = Math.ceil(this.filteredEmployees.length / this.pageSize);
    this.currentPage = 1;
    this.updatePagedEmployees();
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.selectedStatus = '';
    this.selectedRole = '';
    this.selectedEmployee = null;
    this.applyFilter();
  }

  updatePagedEmployees(source: Employee[] = this.filteredEmployees): void {
    this.totalPages = Math.ceil(source.length / this.pageSize);
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.pagedEmployees = source.slice(start, end);
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.updatePagedEmployees();
  }

  onPreviewUpdate(employee: any) {
    if (employee && employee.userId) {
      this.router.navigate(['/admin/editemployee', employee.userId]);
    } else {
      Swal.fire({
        title: 'Invalid Please select a employee with a valid ID.',});
     
    }
  }
    onDeactivate(employee: Employee | null) {
      if (employee && confirm(`Deactivate ${employee.firstName}?`)) {
        // Deactivate logic here
      } else if (!employee) alert("Please select a employee.");
    }

    onReactivate(employee: Employee | null) {
      if (employee && confirm(`Reactivate ${employee.firstName}?`)) {
        // Reactivate logic here
      } else if (!employee) alert("Please select a employee.");
    }
  
    onDelete(employee: Employee | null) {
      if (employee && confirm(`Delete ${employee.firstName}?`)) {
        // Delete logic here
      }
    }
 navigateTo(route: string) {
    if (route === 'dashboard') {
      this.router.navigate(['/admin-dashboard']);
    } else if (route === 'learners') {
      this.router.navigate(['/a-learners']);
    } else if (route === 'employees') {
      this.router.navigate(['/a-employees']);
    } else if (route === 'schedules') {
      this.router.navigate(['/a-schedules']);
    } else if (route === 'medication') {
      this.router.navigate(['/a-medication']);
    } else if (route === 'therapy') {
      this.router.navigate(['/therapy']);
    } else if (route === 'plans') {
      this.router.navigate(['/a-plans']);
    } else if (route === 'archives') {
      this.router.navigate(['/a-archives']);
    } else if (route === 'reports') {
      this.router.navigate(['/a-reports']);
    } else {
      this.router.navigate(['/admin-dashboard']); // fallback
    }
  }

  getPageTitle(): string {
    const titles: { [key: string]: string } = {
      dashboard: 'Dashboard',
      learners: 'Learners',
      employees: 'Employees',
      schedules: 'Schedules',
      medication: 'Medication',
      equipment: 'Equipment',
      plans: 'Plans',
      archives: 'Archives',
      reports: 'Reports'
    };
    return titles[this.activeRoute] || 'Therapy Plans';
  }
  
logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/homepage']);
  }
 
}