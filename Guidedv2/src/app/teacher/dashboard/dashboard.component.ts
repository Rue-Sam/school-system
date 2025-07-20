import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TeacherService } from '../../services/teacher.service';
import { UserService } from '../../services/user.service';
import { ClassDto } from '../../models/academic';



@Component({
  selector: 'teacher-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent  implements OnInit {
  teacherName: string = 'Teacher'; // replace with actual login data if available
  assignedClasses: any[] = [];
  selectedDate: Date = new Date();
selectedDayAssessments: any[] = [];


  dashboardStats = [
    { title: 'Assigned Classes', value: 4 },
    { title: 'Pending Lesson Plans', value: 2 },
    { title: 'IEPs to Review', value: 3 },
    { title: 'Upcoming Schedules', value: 5 }
  ];

  recentNotes = [
    'You submitted a lesson plan for Class A.',
    'IEP for John Doe is pending.',
    'You have a class tomorrow at 9 AM.'
  ];

  constructor(private router: Router,
              private teacherService: TeacherService,
              private userService: UserService
  ) {}

  ngOnInit(): void {
    // Example: fetch teacher name from localStorage or a service
    const teacherData = localStorage.getItem('loggedemployee');
    if (teacherData) {
      const user = JSON.parse(teacherData);
      this.teacherName = user?.userName ?? 'Teacher';

      

       const teacherId = user?.userId;
      if (teacherId) {
        this.loadAssignedClasses(teacherId);
        this.loadAssessmentsForToday(teacherId);

        
      }
    }
  }

  loadAssessmentsForToday(teacherId: string): void {
  const dateString = this.selectedDate.toISOString().split('T')[0];
  this.teacherService.getTeacherAssessmentsByDate(teacherId, dateString).subscribe(data => {
    this.selectedDayAssessments = data;
  });
}

  loadAssignedClasses(teacherId: string): void {
    this.teacherService.getClassesByTeacherId(teacherId).subscribe(classes => {
      this.assignedClasses = classes;
    });
  }

  goTo(route: string) {
    this.router.navigate([route]);
  }
}