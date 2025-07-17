import { Component, OnInit } from '@angular/core';
import { TeacherService } from '../../services/teacher.service';
import { IndividualizedEducationPlanDto } from '../../models/academic';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';

@Component({
  selector: 'app-iep',
  standalone: false,
  templateUrl: './iep.component.html',
  styleUrl: './iep.component.scss'
})
export class IepComponent implements OnInit {
  ieps: IndividualizedEducationPlanDto[] = [];
  pagedIeps: IndividualizedEducationPlanDto[] = [];
  selectedIep: IndividualizedEducationPlanDto | null = null;
  

  loading = true;
  searchTerm = '';
   selectedStatus = '';
  pageSize = 10;
  currentPage = 1;
  totalPages = 1;

  constructor(private teacherSvc: TeacherService, private router: Router) {}

  ngOnInit(): void {
    this.teacherSvc.getAllIeps().subscribe({
      next: data => {
        this.ieps = data;
        this.updatePagedIeps();
        this.loading = false;
      },
      error: err => {
        console.error(err);
        Swal.fire('Error', 'Could not load IEPs.', 'error');
        this.loading = false;
      }
    });
  }

  applyFilter(): void {
    const term = this.searchTerm.toLowerCase();
    const filtered = this.ieps.filter(iep =>
      iep.iepName.toLowerCase().includes(term) || iep.goals.toLowerCase().includes(term)
    );
    this.totalPages = Math.ceil(filtered.length / this.pageSize);
    this.pagedIeps = filtered.slice((this.currentPage - 1) * this.pageSize, this.currentPage * this.pageSize);
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.updatePagedIeps();
  }

  updatePagedIeps(): void {
    this.totalPages = Math.ceil(this.ieps.length / this.pageSize);
    this.pagedIeps = this.ieps.slice((this.currentPage - 1) * this.pageSize, this.currentPage * this.pageSize);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePagedIeps();
    }
  }

  toggleIepSelection(iep: IndividualizedEducationPlanDto): void {
    this.selectedIep = this.selectedIep === iep ? null : iep;
  }

  goToAddIep(): void {
    this.router.navigate(['/teacher/IEP/add']);
  }

  onPreviewUpdate(iep: IndividualizedEducationPlanDto | null): void {
    if (iep) {
      this.router.navigate(['/teacher/IEP/edit', iep.individualizedEducationPlanId]);
    }
  }

  onDelete(iep: IndividualizedEducationPlanDto | null): void {
    if (!iep) return;

    Swal.fire({
      title: 'Are you sure?',
      text: `Delete IEP: ${iep.iepName}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!'
    }).then(result => {
      if (result.isConfirmed) {
        this.teacherSvc.deleteIep(iep.individualizedEducationPlanId).subscribe({
        next: () => {
          Swal.fire('Deleted!', 'The IEP was successfully deleted.', 'success');
          this.ieps = this.ieps.filter(i => i.individualizedEducationPlanId !== iep.individualizedEducationPlanId);
          this.applyFilter();
        },
        error: err => {
          console.error(err);
          Swal.fire('Error', 'Failed to delete the IEP.', 'error');
        }
      });
    }
  });
}
}