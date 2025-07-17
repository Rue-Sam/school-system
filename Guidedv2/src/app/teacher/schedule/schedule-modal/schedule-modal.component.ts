import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { TeacherService } from '../../../services/teacher.service';
import { AssessmentScheduleCreateDto, AssessmentSchedule, LessonPlanDto  } from '../../../models/academic';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-schedule-modal',
  standalone: false,
  templateUrl: './schedule-modal.component.html',
  styleUrl: './schedule-modal.component.scss'
})
export class ScheduleModalComponent implements OnInit {
  @Input() mode: 'add' | 'edit' = 'add';
  @Input() schedule!: AssessmentSchedule;

  form: AssessmentScheduleCreateDto = {
    lessonPlanId: 0,
    assessmentDate: '',
    assessmentName: '',
    assessmentType: '',
    achievableMark: 0
  };
  lessonPlans: LessonPlanDto[] = [];

  assessmentTypeOptions: string[] = ['Quiz', 'Test', 'Assignment', 'Presentation'];
customAssessmentType: string = '';




  constructor(public activeModal: NgbActiveModal, private teacherSvc: TeacherService) {}

  ngOnInit(): void {
    this.teacherSvc.getLessonPlansByCurrentTeacher().subscribe({
      next: data => this.lessonPlans = data,
      error: () => console.error('Failed to load lesson plans')
    });

    if (this.mode === 'edit' && this.schedule) {
      this.form = {
        lessonPlanId: this.schedule.lessonPlanId,
        assessmentDate: this.schedule.assessmentDate,
        assessmentName: this.schedule.assessmentName,
        assessmentType: this.schedule.assessmentType,
        achievableMark: this.schedule.achievableMark
      };
    }
  }

  handleCustomAssessmentTypeChange(value: string) {
  this.form.assessmentType = value;
}


  save(): void {
    if (this.mode === 'add') {
      this.teacherSvc.createAssessmentSchedule(this.form).subscribe({
        next: () => {
          Swal.fire('Success', 'Assessment created', 'success');
          this.activeModal.close(true);
        },
        error: () => Swal.fire('Error', 'Failed to create assessment', 'error')
      });
    } else if (this.mode === 'edit' && this.schedule) {
      this.teacherSvc.updateAssessmentSchedule(this.schedule.assessmentScheduleId, this.form).subscribe({
        next: () => {
          Swal.fire('Success', 'Assessment updated', 'success');
          this.activeModal.close(true);
        },
        error: () => Swal.fire('Error', 'Failed to update assessment', 'error')
      });
    }
  }

  cancel(): void {
    this.activeModal.dismiss();
  }
}