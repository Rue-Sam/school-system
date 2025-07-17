import { Component, OnInit } from '@angular/core';
import { TeacherService }    from '../../services/teacher.service';
import { ClassWithLearners } from '../../models/academic';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-class-list',
  standalone: false,
  templateUrl: './class-list.component.html',
  styleUrl: './class-list.component.scss'
})
export class ClassListComponent implements OnInit {
  classes: ClassWithLearners[] = [];
  loading  = true;
  errorMsg: string | null = null;

  constructor(private teacherSvc: TeacherService) {}

  ngOnInit() {
    this.teacherSvc.getClassesWithLearners().subscribe({
      next: data => {
        this.classes  = data;
        this.loading  = false;
      },
       error: err => {
        console.error(err);
        this.loading = false;

        Swal.fire({
          icon: 'error',
          title: 'Failed to load classes',
          text: 'Please check your connection or try again later.',
        });
      }
    });
  }
}