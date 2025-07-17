import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TeacherService } from '../../services/teacher.service';
import { CreateLessonPlanDto, SubjectDto } from '../../models/academic';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-addplan',
  standalone: false,
  templateUrl: './addplan.component.html',
  styleUrls: ['./addplan.component.scss']
})
export class AddplanComponent implements OnInit {
  form: CreateLessonPlanDto = {
    lessonPlanName: '',
    lessonPlanCategory: '',
    startDate: '',
    endDate: '',
    planStatus: '',
    subjectId: 0,
    coreConcepts: '',
    objective: '',
    
  };
  subjects: SubjectDto[] = [];
  selectedFile: File | null = null;

  categoryOptions = ['Daily', 'Weekly', 'Unit', 'Revision'];
customCategory = '';


  constructor(private teacherSvc: TeacherService, private router: Router) {}

  ngOnInit(): void {
    this.teacherSvc.getAllSubjects().subscribe({
      next: data => this.subjects = data,
      error: err => {
        console.error(err);
        Swal.fire('Error', 'Could not load subjects.', 'error');
      }
    });
  }
  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }
  handleCustomCategoryChange(value: string) {
  this.form.lessonPlanCategory = value;
}

   onSubmit(): void {
    const formData = new FormData();

    // Append form fields explicitly
    formData.append('lessonPlanName', this.form.lessonPlanName);
    formData.append('lessonPlanCategory', this.form.lessonPlanCategory);
    // ✅ Must be stringified into ISO 8601 format
  formData.append('StartDate', this.form.startDate); // ✅ FIXED
formData.append('EndDate', this.form.endDate);     // ✅ FIXED
    formData.append('planStatus', this.form.planStatus);
    formData.append('subjectId', this.form.subjectId.toString());
    formData.append('coreConcepts', this.form.coreConcepts);
    formData.append('objective', this.form.objective);

    // Append file if selected
    if (this.selectedFile) {
      formData.append('file', this.selectedFile);
    }

    this.teacherSvc.createLessonPlan(formData).subscribe({
      next: () => {
        Swal.fire('Success', 'Lesson plan added successfully', 'success').then(() => {
          this.router.navigate(['/teacher/lesson-plan']);
        });
      },
      error: (err) => {
        console.error(err);
        Swal.fire('Error', 'Failed to add lesson plan.', 'error');
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/teacher/lesson-plan']);
  }
}
