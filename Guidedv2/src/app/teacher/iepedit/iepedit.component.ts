import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TeacherService } from '../../services/teacher.service';
import { LearnerService } from '../../services/learner.service';
import { LessonPlanDto, IndividualizedEducationPlanDto } from '../../models/academic';
import { Learner } from '../../models/user';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-iepedit',
  standalone: false,
  templateUrl: './iepedit.component.html',
  styleUrl: './iepedit.component.scss'
})
export class IepeditComponent implements OnInit {
  form: Partial<IndividualizedEducationPlanDto> = {};
  learners: Learner[] = [];
  lessonPlans: LessonPlanDto[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private teacherSvc: TeacherService,
    private learnerSvc: LearnerService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      Swal.fire('Error', 'Invalid IEP ID.', 'error');
      this.router.navigate(['/teacher/iep-list']);
      return;
    }

    this.teacherSvc.getIepById(id).subscribe({
      next: (iep) => this.form = iep,
      error: () => Swal.fire('Error', 'Could not load IEP.', 'error')
    });

    this.teacherSvc.getLessonPlansByCurrentTeacher().subscribe({
      next: data => this.lessonPlans = data
    });

    this.learnerSvc.getLearners().subscribe({
      next: data => this.learners = data
    });
  }

  onSubmit(): void {
    if (!this.form.individualizedEducationPlanId) return;

    this.teacherSvc.updateIep(this.form.individualizedEducationPlanId, this.form).subscribe({
      next: () => {
        Swal.fire('Success', 'IEP updated successfully', 'success').then(() => {
          this.router.navigate(['/teacher/IEP']);
        });
      },
      error: () => Swal.fire('Error', 'Failed to update IEP.', 'error')
    });
  }

  cancel(): void {
    this.router.navigate(['/teacher/IEP']);
  }
}