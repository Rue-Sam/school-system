import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../../../services/employee.service';
import { Employee, UpdateEmployeeDto } from '../../../models/user';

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
  selectedRoleId: number | null = null;// Can define an interface if desired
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
        // 1) build a local array of role‐ids
        const flattenedRoles = (data.userRoles ?? []).map(ur => ({
          userId: data.userId!,
          roleId: ur.role?.roleId ?? 0
        }));

        // Assign the employee object first
        this.employee = {
          ...data,
          userRoles: flattenedRoles
        };

        // Format dateOfBirth and hiredate to yyyy-MM-dd for the input fields
        if (this.employee.dateOfBirth) {
          this.employee.dateOfBirth = new Date(this.employee.dateOfBirth).toISOString().split('T')[0];
        }
        if (this.employee.hiredate) {
          this.employee.hiredate = new Date(this.employee.hiredate).toISOString().split('T')[0];
        }

        // Pick off the first role (or null)
        this.selectedRoleId = flattenedRoles.length > 0
          ? flattenedRoles[0].roleId
          : null;
      },
      error: () => alert('Failed to load employee data')
    });
  }

  loadStatuses(): void {
    this.employeeService.getStatuses().subscribe({
      next: (data) => this.statuses = data,
      error: () => alert('Failed to load statuses')
    });
  }

  loadRoles(): void {
    this.employeeService.getRoles().subscribe({
      next: (data) => this.roles = data,
      error: () => alert('Failed to load roles')
    });
  }

  updateEmployee(): void {
    if (!this.employee) return;

    // Flatten roles to array of IDs
    const roleIds = (this.employee.userRoles || []).map(ur => ur.roleId);

    // Safely convert dates to ISO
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
      userId:         this.employee.userId!,
      identityNumber: this.employee.identityNumber!,    // assert non-null
      firstName:      this.employee.firstName!,
      lastName:       this.employee.lastName!,
      gender:         this.employee.gender,
      dateOfBirth:    dobIso,
      address:        this.employee.address,
      hiredate:       hireIso,
      employeeType:   this.employee.employeeType,
      qualification:  this.employee.qualification,
      email:          this.employee.email!,
      userName:       this.employee.userName!,
      profilePicture: this.employee.profilePicture!,
      statusId:       this.employee.statusId!,          // assert non-null
       roleIds: this.selectedRoleId != null ? [ this.selectedRoleId ] : []
    };

    // <-- Pass the DTO, not the full Employee -->
    this.employeeService.updateEmployee(this.employeeId, dto).subscribe({
      next: () => {
        alert('Employee updated successfully');
        this.router.navigate(['admin/employees']);
      },
      error: err => {
        console.error('Update failed:', err);
        alert('Failed to update employee');
      }
    });
  }

  cancel(): void {
    this.router.navigate(['admin/employees']);
  }
}
