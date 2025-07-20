import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TeacherService } from '../../services/teacher.service';
import { CreateLessonPlanDto, SubjectDto, LessonPlanDto } from '../../models/academic';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-editplan',
  standalone: false,
  templateUrl: './editplan.component.html',
  styleUrl: './editplan.component.scss'
})
export class EditplanComponent implements OnInit {
  form: CreateLessonPlanDto;
  subjects: SubjectDto[] = [];
  selectedFile: File | null = null;
  existingFilePath: string | null = null;
  lessonPlanId: number;

  constructor(private route: ActivatedRoute, private router: Router, private teacherSvc: TeacherService) {
    this.form = {
      lessonPlanName: '',
      lessonPlanCategory: '',
      startDate: '',
      endDate: '',
      planStatus: '',
      subjectId: 0,
      coreConcepts: '',
      objective: '',
      filepath: '' 
    };
    this.lessonPlanId = Number(this.route.snapshot.paramMap.get('id'));
  }

  ngOnInit(): void {
    this.teacherSvc.getAllSubjects().subscribe(data => this.subjects = data);

    this.teacherSvc.getLessonPlanById(this.lessonPlanId).subscribe(plan => {
      this.form = {
        lessonPlanName: plan.lessonPlanName,
        lessonPlanCategory: plan.lessonPlanCategory,
        startDate: plan.startDate,
        endDate: plan.endDate,
        planStatus: plan.planStatus,
        subjectId: plan.subjectId,
        coreConcepts: plan.coreConcepts,
        objective: plan.objective,
        filepath: plan.filepath 
      };
      
    });
  }
  getFileExtension(filePath: string): string {
  return filePath?.split('.').pop()?.toLowerCase() || '';
}


  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file && this.existingFilePath) {
      Swal.fire({
        title: 'Replace File?',
        text: 'A file is already uploaded. Replace it with the new one?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Yes, replace it',
        cancelButtonText: 'No'
      }).then(result => {
        if (result.isConfirmed) {
          this.selectedFile = file;
        }
      });
    } else {
      this.selectedFile = file;
    }
  }

  onSubmit(): void {
    const formData = new FormData();
    formData.append('lessonPlanName', this.form.lessonPlanName);
    formData.append('lessonPlanCategory', this.form.lessonPlanCategory);
    formData.append('startDate', new Date(this.form.startDate).toISOString());
    formData.append('endDate', new Date(this.form.endDate).toISOString());
    formData.append('planStatus', this.form.planStatus);
    formData.append('subjectId', this.form.subjectId.toString());
    formData.append('coreConcepts', this.form.coreConcepts);
    formData.append('objective', this.form.objective);

    if (this.selectedFile) {
      formData.append('file', this.selectedFile);
    }

    this.teacherSvc.updateLessonPlan(this.lessonPlanId, formData).subscribe({
      next: () => {
        Swal.fire('Success', 'Lesson plan updated successfully', 'success').then(() => {
          this.router.navigate(['/teacher/lesson-plan']);
        });
      },
      error: () => {
        Swal.fire('Error', 'Failed to update lesson plan.', 'error');
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/teacher/lesson-plan']);
  }
}
