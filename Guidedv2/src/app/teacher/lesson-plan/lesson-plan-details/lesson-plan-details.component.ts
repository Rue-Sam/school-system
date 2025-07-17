import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { TeacherService } from '../../../services/teacher.service';
import { LessonPlanDto, AssessmentSchedule } from '../../../models/academic';


@Component({
  selector: 'app-lesson-plan-details',
  standalone: false,
  templateUrl: './lesson-plan-details.component.html',
  styleUrl: './lesson-plan-details.component.scss'
})
export class LessonPlanDetailsComponent implements OnInit {
  @Input() lessonPlan!: LessonPlanDto;
  assessments: AssessmentSchedule[] = [];

  constructor(public modal: NgbActiveModal, private teacherSvc: TeacherService) {}

  ngOnInit(): void {
    if (this.lessonPlan?.lessonPlanId) {
      this.teacherSvc.getAssessmentSchedules().subscribe({
        next: data => {
          this.assessments = data.filter(a => a.lessonPlanId === this.lessonPlan.lessonPlanId);
        },
        error: () => {
          this.assessments = [];
        }
      });
    }
  }

  close() {
    this.modal.dismiss();
  }
}
