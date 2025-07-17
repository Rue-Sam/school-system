import { Component, OnInit } from '@angular/core';
import { TeacherService } from '../../services/teacher.service';
import { LearnerService } from '../../services/learner.service'; 
import { Router } from '@angular/router';
import { IndividualizedEducationPlanDto, LearnerListDto, LessonPlanDto, Merit } from '../../models/academic';
import { Learner } from '../../models/user';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-iepadd',
  standalone: false,
  templateUrl: './iepadd.component.html',
  styleUrl: './iepadd.component.scss'
})
export class IepaddComponent implements OnInit {
  learners: Learner[] = [];
  lessonPlans: LessonPlanDto[] = [];
  selectedMerit: Merit | null = null;
  merits: Merit[] = [];



  

  form: Partial<IndividualizedEducationPlanDto> = {
    learnerId: '',
    lessonPlanId: 0,
    iepName: '',
    goals: '',
    progressTracking: '',
    description: '',
    startDate: '',
    endDate: ''
  };

  constructor(
    private teacherSvc: TeacherService,
    private learnerSvc: LearnerService, // ✅ inject LearnerService
    private router: Router
  ) {}

  ngOnInit(): void {
    this.teacherSvc.getAllMerits().subscribe({
    next: data => this.merits = data,
    error: err => console.error('Could not load merits', err)
  });
    this.learnerSvc.getLearners().subscribe({
      next: data => this.learners = data,
      error: () => Swal.fire('Error', 'Could not load learners', 'error')
    });

    this.teacherSvc.getLessonPlansByCurrentTeacher().subscribe({
      next: data => this.lessonPlans = data,
      error: () => Swal.fire('Error', 'Could not load lesson plans', 'error')
    });
  }
  onMeritChange(id: number) {
  this.selectedMerit = this.merits.find(m => m.meritId === +id) || null;
}

  onSubmit(): void {
    if (!this.form.learnerId || !this.form.lessonPlanId || !this.form.iepName || !this.form.goals) {
      Swal.fire('Missing fields', 'Please complete all required fields.', 'warning');
      return;
    }

    this.teacherSvc.createIep(this.form).subscribe({
      next: () => {
        Swal.fire('Success', 'IEP added successfully', 'success').then(() => {
          this.router.navigate(['/teacher/IEP']);
        });
      },
      error: () => Swal.fire('Error', 'Failed to create IEP', 'error')
    });
  }

  cancel(): void {
    this.router.navigate(['/teacher/IEP']);
  }
}