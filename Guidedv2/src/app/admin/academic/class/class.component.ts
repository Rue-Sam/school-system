import { Component, OnInit } from '@angular/core';
import { AcademicService } from '../../../services/academic.service';
import { TeacherDto, TherapistDto } from '../../../models/user';
import { Router } from '@angular/router';
import { ClassDto, CreateClassDto, UpdateClassDto } from '../../../models/academic';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-class',
  standalone: false,
  templateUrl: './class.component.html',
  styleUrl: './class.component.scss'
})
export class ClassComponent implements OnInit {
   // --- filter & pagination state ---
  searchTerm: string = '';
  selectedGradeId: number | '' = '';
  pageSize: number = 10;
  currentPage: number = 1;
  totalPages: number = 0;

  classes: ClassDto[] = [];
  filteredClasses: ClassDto[] = [];
  pagedClasses: ClassDto[] = [];

   // --- selection ---
  selectedClass: ClassDto | null = null;

  // for "Add New Class"
  newClass: CreateClassDto = {
    name: '',
    description: '',
    gradeId: 0
  };

  // for "Edit Class"
  editing = false;
  editClass!: UpdateClassDto;

  teachers: TeacherDto[] = [];
  selectedTeacherId: string | null = null;

  therapists: TherapistDto[] = [];
   // modal state
  showTeacherModal = false;
  classIdToAssignTeacher: number | null = null;

  showOtModal = false;
  classIdToAssignOt: number | null = null;
  occupationalList: TherapistDto[]  = [];
  selectedOtId:    string | null    = null;

  // ST modal state
  showStModal = false;
  classIdToAssignSt: number | null = null;
  speechList:      TherapistDto[]   = [];
  selectedStId:    string | null    = null;

  // PT modal state
  showPtModal = false;
  classIdToAssignPt: number | null = null;
  physicalList:    TherapistDto[]   = [];
  selectedPtId:    string | null    = null;


  constructor(private academicService: AcademicService, private router: Router) {}

  
  ngOnInit() {
    this.loadClasses();
    this.loadTeachers();
    this.loadTherapists();
  }

  // opens the modal and records which class we’re assigning
  openAssignTeacherModal(classId: number) {
     console.log('Opening Teacher Modal for class:', classId);
    this.classIdToAssignTeacher = classId;
    this.selectedTeacherId = null;   // clear previous
    this.showTeacherModal = true;
  }

  // closes without action
  cancelAssignTeacher() {
    this.showTeacherModal = false;
    this.classIdToAssignTeacher = null;
  }


  loadClasses() {
    this.academicService.getAllClasses().subscribe(list =>{
      this.classes = list;
      this.resetFilters();
    });
  }
  private loadTeachers() {
    this.academicService.getTeachers()
      .subscribe(list => {
      this.teachers = list;
      console.log('Teachers loaded:', list);
    });
  }

   private loadTherapists() {
    this.academicService.getTherapists().subscribe(list => this.therapists = list);
  }

  // — OT —
  openAssignOtModal(classId: number) {
    this.classIdToAssignOt = classId;
    this.occupationalList = this.therapists
      .filter(t => t.specialisation.toLowerCase() === 'occupational');
    this.selectedOtId = null;
    this.showOtModal = true;
  }
  cancelAssignOt() {
    this.showOtModal = false;
  }
  confirmAssignOt() {
    this.academicService.assignOccupationalTherapist(
      this.classIdToAssignOt!, this.selectedOtId!
    ).subscribe({
      next: () => {
        alert(`✅ OT assigned to class ${this.classIdToAssignOt}`);
        this.showOtModal = false;
        this.loadTherapists();
      },
      error: e => alert(`❌ ${e.error?.message || e.statusText}`)
    });
  }

  // — Speech —
  openAssignStModal(classId: number) {
    this.classIdToAssignSt = classId;
    this.speechList = this.therapists
      .filter(t => t.specialisation.toLowerCase() === 'speech');
    this.selectedStId = null;
    this.showStModal = true;
  }
  cancelAssignSt() { this.showStModal = false; }
  confirmAssignSt() {
    this.academicService.assignSpeechTherapist(
      this.classIdToAssignSt!, this.selectedStId!
    ).subscribe({
      next: () => {
        alert(`✅ Speech Therapist assigned to class ${this.classIdToAssignSt}`);
        this.showStModal = false;
        this.loadTherapists();
      },
      error: e => alert(`❌ ${e.error?.message || e.statusText}`)
    });
  }

  // — Physical —
  openAssignPtModal(classId: number) {
    this.classIdToAssignPt = classId;
    this.physicalList = this.therapists
      .filter(t => t.specialisation.toLowerCase() === 'physical');
    this.selectedPtId = null;
    this.showPtModal = true;
  }
  cancelAssignPt() { this.showPtModal = false; }
  confirmAssignPt() {
    this.academicService.assignPhysicalTherapist(
      this.classIdToAssignPt!, this.selectedPtId!
    ).subscribe({
      next: () => {
        alert(`✅ Physical Therapist assigned to class ${this.classIdToAssignPt}`);
        this.showPtModal = false;
        this.loadTherapists();
      },
      error: e => alert(`❌ ${e.error?.message || e.statusText}`)
    });
  }

   applyFilter(): void {
    // filter by name & grade
    const name = this.searchTerm.trim().toLowerCase();
    this.filteredClasses = this.classes.filter(c =>
      ( !name || c.name.toLowerCase().includes(name) ) &&
      ( !this.selectedGradeId || c.gradeId === this.selectedGradeId )
    );

    // reset pagination
    this.currentPage = 1;
    this.totalPages = Math.ceil(this.filteredClasses.length / this.pageSize) || 1;
    this.updatePagedClasses();
    this.selectedClass = null;
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.selectedGradeId = '';
    this.applyFilter();
  }

  toggleClassSelection(c: ClassDto): void {
    this.selectedClass = this.selectedClass === c ? null : c;
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.updatePagedClasses();
  }
  updatePagedClasses(): void {
    const start = (this.currentPage - 1) * this.pageSize;
    this.pagedClasses = this.filteredClasses.slice(start, start + this.pageSize);
  }
  



  createClass() {
    this.academicService.createClass(this.newClass).subscribe(() => {
      this.loadClasses();
      this.newClass = { name: '', description: '', gradeId: 0 };
    });
  }

   // <-- updated signature here to accept null -->
  startEdit(c: ClassDto | null): void {
    if (!c) return;
    this.editing = true;
    this.editClass = {
      id:          c.id,
      name:        c.name,
      description: c.description,
      gradeId:     c.gradeId
    };
  }
  updateClass() {
    this.academicService.updateClass(this.editClass).subscribe(() => {
      this.loadClasses();
      this.editing = false;
    });
  }

  cancelEdit() {
    this.editing = false;
  }

   assignLearner(classId: number) {
    this.router.navigate(['admin/learners', 'assign', classId]);
  }
  confirmAssignTeacher() {
    if (!this.classIdToAssignTeacher || !this.selectedTeacherId) return;
    this.academicService
      .assignTeacher(this.classIdToAssignTeacher, this.selectedTeacherId)
      .subscribe({
        next: () => {
          alert(`✅ Teacher assigned to class #${this.classIdToAssignTeacher}.`);
          this.loadClasses();
          this.showTeacherModal = false;
        },
        error: err => {
          const msg = err.error?.message || 'Unknown error';
          alert(`❌ ${msg}`);
        }
      });
  }


  assignTeacher(classId: number) {
    if (!this.selectedTeacherId) {
      return alert('Please select a teacher to assign.');
    }
    this.academicService.assignTeacher(classId, this.selectedTeacherId)
      .subscribe({
        next: () => {
          alert(`✅ Assigned teacher to class #${classId}`);
          this.loadClasses();
        },
        error: err => {
          const msg = err.error?.message || 'Unknown error';
          alert(`❌ ${msg}`);
        }
      });
  }


  assignOT(classId: number) {
    const userId = prompt('Enter Occupational Therapist UserId:');
    if (userId) {
      this.academicService
        .assignOccupationalTherapist(classId, userId)
        .subscribe(() => alert('OT assigned!'));
    }
  }

  assignST(classId: number) {
    const userId = prompt('Enter Speech Therapist UserId:');
    if (userId) {
      this.academicService
        .assignSpeechTherapist(classId, userId)
        .subscribe(() => alert('ST assigned!'));
    }
  }

  assignPT(classId: number) {
    const userId = prompt('Enter Physical Therapist UserId:');
    if (userId) {
      this.academicService
        .assignPhysicalTherapist(classId, userId)
        .subscribe(() => alert('PT assigned!'));
    }
  }
  logout() { 
  this.router.navigate(['/homepage']); 
}

}
