import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TeacherService } from '../../services/teacher.service';
import { LessonPlanDto } from '../../models/academic';
import Swal from 'sweetalert2';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { LessonPlanDetailsComponent } from './lesson-plan-details/lesson-plan-details.component';


@Component({
  selector: 'app-lesson-plan',
  standalone: false,
  templateUrl: './lesson-plan.component.html',
  styleUrl: './lesson-plan.component.scss'
})
export class LessonPlanComponent implements OnInit{

lessonPlans: LessonPlanDto[] = [];
  pagedLessonPlans: LessonPlanDto[] = [];
  uniqueCategories: string[] = [];
  selectedLessonPlan: LessonPlanDto | null = null;

  searchTerm = '';
  selectedStatus = '';
  selectedCategory = '';
  pageSize = 10;
  currentPage = 1;
  totalPages = 1;
  loading = true;

  constructor(private teacherSvc: TeacherService, private router: Router, private modalService: NgbModal) {}

  ngOnInit() {
    this.teacherSvc.getLessonPlansByCurrentTeacher().subscribe({
      next: data => {
        this.lessonPlans = data;
        this.uniqueCategories = [
          ...new Set(this.lessonPlans.map(p => p.lessonPlanCategory))
        ];
        this.updatePagedLessonPlans();
        this.loading = false;
      },
      error: err => {
        console.error(err);
        this.loading = false;
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Could not load your lesson plans.'
        });
      }
    });
  }

  openPreviewModal(): void {
  if (!this.selectedLessonPlan) return;

  const modalRef = this.modalService.open(LessonPlanDetailsComponent, { size: 'lg' });
  modalRef.componentInstance.lessonPlan = this.selectedLessonPlan;
}

  applyFilter() {
    const term = this.searchTerm.toLowerCase();

    const filtered = this.lessonPlans.filter(plan => {
      const matchesSearch =
        plan.lessonPlanName.toLowerCase().includes(term) ||
        plan.lessonPlanCategory.toLowerCase().includes(term);

      const matchesStatus = this.selectedStatus
        ? plan.planStatus === this.selectedStatus
        : true;

      const matchesCategory = this.selectedCategory
        ? plan.lessonPlanCategory === this.selectedCategory
        : true;

      return matchesSearch && matchesStatus && matchesCategory;
    });

    this.totalPages = Math.ceil(filtered.length / this.pageSize);
    this.pagedLessonPlans = filtered.slice(
      (this.currentPage - 1) * this.pageSize,
      this.currentPage * this.pageSize
    );
  }

  resetFilters() {
    this.searchTerm = '';
    this.selectedStatus = '';
    this.selectedCategory = '';
    this.updatePagedLessonPlans();
  }

  updatePagedLessonPlans() {
    this.totalPages = Math.ceil(this.lessonPlans.length / this.pageSize);
    this.pagedLessonPlans = this.lessonPlans.slice(
      (this.currentPage - 1) * this.pageSize,
      this.currentPage * this.pageSize
    );
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePagedLessonPlans();
    }
  }

  toggleLessonPlanSelection(plan: LessonPlanDto) {
    this.selectedLessonPlan = this.selectedLessonPlan === plan ? null : plan;
  }

  goToAddLessonPlan() {
   this.router.navigate(['/teacher/lesson-plan/add']);
  }

  onPreviewUpdate(plan: LessonPlanDto | null) {
    if (plan) {
      this.router.navigate(['/teacher/lesson-plan/edit', plan.lessonPlanId]);
    }
  }

  onDelete(plan: LessonPlanDto | null) {
  if (!plan) return;

  Swal.fire({
    title: 'Are you sure?',
    text: `Delete plan: ${plan.objective}?`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Yes, delete it!'
  }).then(result => {
    if (result.isConfirmed) {
      this.teacherSvc.deleteLessonPlan(plan.lessonPlanId).subscribe({
        next: () => {
          Swal.fire('Deleted!', 'The lesson plan has been deleted.', 'success');
          // Remove from local array
          this.lessonPlans = this.lessonPlans.filter(p => p.lessonPlanId !== plan.lessonPlanId);
          this.selectedLessonPlan = null;
          this.updatePagedLessonPlans(); // Recalculate pagination
        },
        error: err => {
          console.error(err);
          Swal.fire('Error', 'Failed to delete lesson plan.', 'error');
        }
      });
    }
  });
}

}