
import { Component, OnInit } from '@angular/core';
import { CalendarEvent, CalendarView } from 'angular-calendar';
import { TeacherService } from '../../services/teacher.service';
import { AssessmentSchedule, LessonPlanDto  } from '../../models/academic';
import { startOfDay } from 'date-fns';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ScheduleModalComponent } from './schedule-modal/schedule-modal.component';
import { Subject } from 'rxjs';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-schedule',
  standalone: false,
  templateUrl: './schedule.component.html',
  styleUrl: './schedule.component.scss'
})
export class ScheduleComponent implements OnInit {
  viewDate: Date = new Date();
  events: CalendarEvent[] = [];
  refresh = new Subject<void>();
  activeDayIsOpen: boolean = true;
  selectedEvent: CalendarEvent | null = null;

   allSchedules: AssessmentSchedule[] = [];
  selectedDayAssessments: AssessmentSchedule[] = [];
  selectedDate: Date = new Date();

  

  constructor(private teacherSvc: TeacherService, private modalSvc: NgbModal) {}

ngOnInit(): void {
    this.loadSchedules();
  }
  handleEvent(event: CalendarEvent): void {
  this.selectedEvent = event;
}

  loadSchedules(): void {
    this.teacherSvc.getAssessmentSchedules().subscribe({
      next: data => {
        this.allSchedules = data;
        this.events = data.map(a => ({
          start: startOfDay(new Date(a.assessmentDate)),
          title: `${a.assessmentName} (${a.assessmentType})`,
          meta: a
        }));
        this.refresh.next();
        this.dayClicked({ date: this.selectedDate });
      },
      error: err => Swal.fire('Error', 'Could not load assessments', 'error')
    });
  }

  dayClicked(day: { date: Date }): void {
    this.selectedDate = day.date;
    const dateStr = startOfDay(day.date).toDateString();
    this.selectedDayAssessments = this.allSchedules.filter(a =>
      startOfDay(new Date(a.assessmentDate)).toDateString() === dateStr
    );
  }

  openAddModal(): void {
    const modalRef = this.modalSvc.open(ScheduleModalComponent, { size: 'lg' });
    modalRef.componentInstance.mode = 'add';

    modalRef.result.then(() => this.loadSchedules()).catch(() => {});
  }

  openEditModal(schedule: AssessmentSchedule): void {
    const modalRef = this.modalSvc.open(ScheduleModalComponent, { size: 'lg' });
    modalRef.componentInstance.mode = 'edit';
    modalRef.componentInstance.schedule = schedule;

    modalRef.result.then(() => this.loadSchedules()).catch(() => {});
  }

  confirmDelete(schedule: AssessmentSchedule): void {
    Swal.fire({
      title: 'Are you sure?',
      text: `Delete ${schedule.assessmentName}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it'
    }).then(result => {
      if (result.isConfirmed) {
        this.teacherSvc.deleteAssessmentSchedule(schedule.assessmentScheduleId).subscribe({
          next: () => this.loadSchedules(),
          error: () => Swal.fire('Error', 'Failed to delete', 'error')
        });
      }
    });
  }

  handleEventClick(event: CalendarEvent): void {
    const sched: AssessmentSchedule = event.meta;
    this.dayClicked({ date: new Date(sched.assessmentDate) });
  }
}