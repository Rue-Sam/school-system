import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../../../services/employee.service';
import { Employee, UpdateEmployeeDto } from '../../../models/user';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-editemployee',
  standalone: false,
  templateUrl: './editemployee.component.html',
  styleUrl: './editemployee.component.scss'
})
export class EditemployeeComponent implements OnInit {
  employeeId!: string;
  employee: Employee | null = null;
  statuses: any[] = [];
  roles: any[] = [];
  selectedRoleId: number | null = null; // Can define an interface if desired
  today = new Date().toISOString().split('T')[0];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private employeeService: EmployeeService
  ) {}

  ngOnInit(): void {
    this.employeeId = this.route.snapshot.paramMap.get('id')!;
    this.loadStatuses();
    this.loadRoles();
    this.loadEmployee();
  }

  loadEmployee(): void {
    this.employeeService.getEmployeeById(this.employeeId).subscribe({
      next: data => {
        const flattenedRoles = (data.userRoles ?? []).map(ur => ({
          userId: data.userId!,
          roleId: ur.role?.roleId ?? 0
        }));

        this.employee = {
          ...data,
          userRoles: flattenedRoles
        };

        if (this.employee.dateOfBirth) {
          this.employee.dateOfBirth = new Date(this.employee.dateOfBirth).toISOString().split('T')[0];
        }
        if (this.employee.hiredate) {
          this.employee.hiredate = new Date(this.employee.hiredate).toISOString().split('T')[0];
        }

        this.selectedRoleId = flattenedRoles.length > 0
          ? flattenedRoles[0].roleId
          : null;
      },
      error: () => Swal.fire('Error', 'Failed to load employee data', 'error')
    });
  }

  loadStatuses(): void {
    this.employeeService.getStatuses().subscribe({
      next: (data) => this.statuses = data,
      error: () => Swal.fire('Error', 'Failed to load statuses', 'error')
    });
  }

  loadRoles(): void {
    this.employeeService.getRoles().subscribe({
      next: (data) => this.roles = data,
      error: () => Swal.fire('Error', 'Failed to load roles', 'error')
    });
  }

  updateEmployee(): void {
    if (!this.employee) return;

    const roleIds = (this.employee.userRoles || []).map(ur => ur.roleId);

    let dobIso: string | undefined;
    if (this.employee.dateOfBirth instanceof Date) {
      dobIso = this.employee.dateOfBirth.toISOString();
    } else {
      dobIso = this.employee.dateOfBirth;
    }
    let hireIso: string | undefined;
    if (this.employee.hiredate instanceof Date) {
      hireIso = this.employee.hiredate.toISOString();
    } else {
      hireIso = this.employee.hiredate;
    }

    const dto: UpdateEmployeeDto = {
      userId: this.employee.userId!,
      identityNumber: this.employee.identityNumber!,
      firstName: this.employee.firstName!,
      lastName: this.employee.lastName!,
      gender: this.employee.gender,
      dateOfBirth: dobIso,
      address: this.employee.address,
      hiredate: hireIso,
      employeeType: this.employee.employeeType,
      qualification: this.employee.qualification,
      email: this.employee.email!,
      userName: this.employee.userName!,
      profilePicture: this.employee.profilePicture!,
      statusId: this.employee.statusId!,
      roleIds: this.selectedRoleId != null ? [this.selectedRoleId] : []
    };

    this.employeeService.updateEmployee(this.employeeId, dto).subscribe({
      next: () => {
        Swal.fire({
                      position: "top-end",
                      text: `Employee (${this.employee?.firstName} ${this.employee?.lastName}) updated successfully`,
                      timer: 1800, 
                      timerProgressBar: true,
                      showConfirmButton: false,
                    });
        
        this.router.navigate(['admin/employees']);
      },
      error: err => {
        console.error('Update failed:', err);
        Swal.fire('Error', 'Failed to update employee', 'error');
      }
    });
  }

  cancel(): void {
    this.router.navigate(['admin/employees']);
  }
}
