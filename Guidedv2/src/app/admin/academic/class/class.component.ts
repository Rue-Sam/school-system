import { Component, OnInit } from '@angular/core';
import { AcademicService } from '../../../services/academic.service';
import { TeacherDto, TherapistDto } from '../../../models/user';
import { Router } from '@angular/router';
import { ClassDto, CreateClassDto, UpdateClassDto } from '../../../models/academic';
import Swal from 'sweetalert2';
import { firstValueFrom } from 'rxjs';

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
  selectedGrade = '';
  gradeOptions = ['R', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

  classes: ClassDto[] = [];
  filteredClasses: ClassDto[] = [];
  pagedClasses: ClassDto[] = [];
  selectedClass: ClassDto | null = null;

  newClass: CreateClassDto = {
    name: '',
    description: '',
    gradeId: 0
  };

  teachers: TeacherDto[] = [];
  therapists: TherapistDto[] = [];

  constructor(private academicService: AcademicService, private router: Router) {}

  ngOnInit() {
    this.loadClasses();
    this.loadTeachers();
    this.loadTherapists();
  }

  // --- SWEET ALERT MODALS ---

  // Teacher Assignment Modal
  async openAssignTeacherModal(classId: number) {
    if (!this.selectedClass) return;

    const teacherOptions: { [key: string]: string } = {};
    this.teachers.forEach(t => {
      teacherOptions[t.userId] = `${t.firstName} ${t.lastName}`;
    });

    const { value: selectedTeacherId } = await Swal.fire({
      title: `Assign Teacher to Class: ${this.selectedClass.name}`,
      input: 'select',
      inputOptions: teacherOptions,
      inputPlaceholder: 'Select a teacher',
      showCancelButton: true,
      confirmButtonText: 'Assign',
      cancelButtonText: 'Cancel',
      inputValidator: (value) => {
        if (!value) {
          return 'Please select a teacher!';
        }
        return null;
      }
    });

    if (selectedTeacherId) {
      this.confirmAssignTeacher(classId, selectedTeacherId);
    }
  }

  // OT Assignment Modal
  async openAssignOtModal(classId: number) {
    if (!this.selectedClass) return;

    const occupationalList = this.therapists.filter(t => 
      t.specialisation.toLowerCase() === 'occupational'
    );

    if (occupationalList.length === 0) {
      Swal.fire('No OTs Available', 'No Occupational Therapists found in the system.', 'info');
      return;
    }

    const otOptions: { [key: string]: string } = {};
    occupationalList.forEach(t => {
      otOptions[t.userId] = `${t.firstName} ${t.lastName} - ${t.specialisation}`;
    });

    const { value: selectedOtId } = await Swal.fire({
      title: `Assign Occupational Therapist to Class: ${this.selectedClass.name}`,
      input: 'select',
      inputOptions: otOptions,
      inputPlaceholder: 'Select an Occupational Therapist',
      showCancelButton: true,
      confirmButtonText: 'Assign',
      cancelButtonText: 'Cancel',
      inputValidator: (value) => {
        if (!value) {
          return 'Please select an OT!';
        }
        return null;
      }
    });

    if (selectedOtId) {
      this.confirmAssignOt(classId, selectedOtId);
    }
  }

  // ST Assignment Modal
  async openAssignStModal(classId: number) {
    if (!this.selectedClass) return;

    const speechList = this.therapists.filter(t => 
      t.specialisation.toLowerCase() === 'speech'
    );

    if (speechList.length === 0) {
      Swal.fire('No STs Available', 'No Speech Therapists found in the system.', 'info');
      return;
    }

    const stOptions: { [key: string]: string } = {};
    speechList.forEach(t => {
      stOptions[t.userId] = `${t.firstName} ${t.lastName} - ${t.specialisation}`;
    });

    const { value: selectedStId } = await Swal.fire({
      title: `Assign Speech Therapist to Class: ${this.selectedClass.name}`,
      input: 'select',
      inputOptions: stOptions,
      inputPlaceholder: 'Select a Speech Therapist',
      showCancelButton: true,
      confirmButtonText: 'Assign',
      cancelButtonText: 'Cancel',
      inputValidator: (value) => {
        if (!value) {
          return 'Please select an ST!';
        }
        return null;
      }
    });

    if (selectedStId) {
      this.confirmAssignSt(classId, selectedStId);
    }
  }

  // PT Assignment Modal
  async openAssignPtModal(classId: number) {
    if (!this.selectedClass) return;

    const physicalList = this.therapists.filter(t => 
      t.specialisation.toLowerCase() === 'physical'
    );

    if (physicalList.length === 0) {
      Swal.fire('No PTs Available', 'No Physical Therapists found in the system.', 'info');
      return;
    }

    const ptOptions: { [key: string]: string } = {};
    physicalList.forEach(t => {
      ptOptions[t.userId] = `${t.firstName} ${t.lastName} - ${t.specialisation}`;
    });

    const { value: selectedPtId } = await Swal.fire({
      title: `Assign Physical Therapist to Class: ${this.selectedClass.name}`,
      input: 'select',
      inputOptions: ptOptions,
      inputPlaceholder: 'Select a Physical Therapist',
      showCancelButton: true,
      confirmButtonText: 'Assign',
      cancelButtonText: 'Cancel',
      inputValidator: (value) => {
        if (!value) {
          return 'Please select a PT!';
        }
        return null;
      }
    });

    if (selectedPtId) {
      this.confirmAssignPt(classId, selectedPtId);
    }
  }

  // --- CONFIRMATION METHODS ---

  confirmAssignTeacher(classId: number, teacherId: string) {
    this.academicService.assignTeacher(classId, teacherId).subscribe({
      next: () => {
        Swal.fire('Success!', `Teacher assigned to class successfully.`, 'success');
        this.loadClasses();
      },
      error: (err) => {
        const msg = err.error?.message || 'Unknown error';
        Swal.fire('Error!', `Failed to assign teacher: ${msg}`, 'error');
      }
    });
  }

  confirmAssignOt(classId: number, otId: string) {
    this.academicService.assignOccupationalTherapist(classId, otId).subscribe({
      next: () => {
        Swal.fire('Success!', `Occupational Therapist assigned to class successfully.`, 'success');
        this.loadTherapists();
      },
      error: (err) => {
        const msg = err.error?.message || 'Unknown error';
        Swal.fire('Error!', `Failed to assign OT: ${msg}`, 'error');
      }
    });
  }

  confirmAssignSt(classId: number, stId: string) {
    this.academicService.assignSpeechTherapist(classId, stId).subscribe({
      next: () => {
        Swal.fire('Success!', `Speech Therapist assigned to class successfully.`, 'success');
        this.loadTherapists();
      },
      error: (err) => {
        const msg = err.error?.message || 'Unknown error';
        Swal.fire('Error!', `Failed to assign ST: ${msg}`, 'error');
      }
    });
  }

  confirmAssignPt(classId: number, ptId: string) {
    this.academicService.assignPhysicalTherapist(classId, ptId).subscribe({
      next: () => {
        Swal.fire('Success!', `Physical Therapist assigned to class successfully.`, 'success');
        this.loadTherapists();
      },
      error: (err) => {
        const msg = err.error?.message || 'Unknown error';
        Swal.fire('Error!', `Failed to assign PT: ${msg}`, 'error');
      }
    });
  }

  // Delete Class with SweetAlert
  onDelete(c: ClassDto | null): void {
    if (!c) return;

    Swal.fire({
      title: 'Are you sure?',
      text: `You are about to delete class "${c.name}". This action cannot be undone!`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        this.academicService.deleteClass(c.id).subscribe({
          next: () => {
            Swal.fire('Deleted!', `Class "${c.name}" has been deleted successfully.`, 'success');
            this.loadClasses();
            this.selectedClass = null;
          },
          error: (err) => {
            const msg = err.error?.message || 'Unknown error';
            Swal.fire('Error!', `Failed to delete class: ${msg}`, 'error');
          }
        });
      }
    });
  }

  // --- EXISTING METHODS (keep as is) ---

  loadClasses() {
    this.academicService.getAllClasses().subscribe(list => {
      this.classes = list;
      this.resetFilters();
    });
  }

  private loadTeachers() {
    this.academicService.getTeachers().subscribe(list => {
      this.teachers = list;
      console.log('Teachers loaded:', list);
    });
  }

  private loadTherapists() {
    this.academicService.getTherapists().subscribe(list => this.therapists = list);
  }

  applyFilter(): void {
    const name = this.searchTerm.trim().toLowerCase();
    this.filteredClasses = this.classes.filter(c =>
      (!name || c.name.toLowerCase().includes(name)) &&
      (!this.selectedGradeId || c.gradeId === this.selectedGradeId)
    );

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

  // Replace startEdit method with SweetAlert modal
  async startEdit(c: ClassDto | null): Promise<void> {
    if (!c) return;

    const gradeOptions: { [key: string]: string } = {};
    this.gradeOptions.forEach(g => {
      gradeOptions[g] = `Grade ${g}`;
    });

    const { value: formValues } = await Swal.fire({
      title: `<h2 style="color: #003C5C; margin-bottom: 20px;">Edit Class: ${c.name}</h2>`,
      html: `
        <div style="text-align: left; padding: 10px;">
          
            <div class="card-header bg-primary text-white rounded" style="border-radius: 2rem !important; padding: 1rem;">
              <h4 class="mb-0 text-white">Class Information</h4>
            </div>
            <div class="card-body p-4">
              <!-- Name and Grade Row -->
              <div class="row mb-3">
                <div class="col-md-8 mb-3 mb-md-0">
                  <label class="form-label text-muted">Class Name *:</label>
                  <input id="swal-input1" 
                         class="form-control-underline" 
                         placeholder="Enter class name" 
                         value="${c.name}"
                         style="width: 100%;">
                </div>
                
                <div class="col-md-4 mb-3 mb-md-0">
                  <label class="form-label text-muted">Grade *:</label>
                  <select id="swal-input3" 
                          class="form-control form-select"
                          style="border-radius: 50rem !important; border: 1px solid #e0e3e7; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03); height: 44px; font-size: smaller;">
                    ${Object.entries(gradeOptions).map(([value, text]) => 
                      `<option value="${value}" ${value === String(c.gradeId) ? 'selected' : ''}>${text}</option>`
                    ).join('')}
                  </select>
                </div>
              </div>
              
              <!-- Description -->
              <div class="mb-0">
                <label class="form-label text-muted">Description:</label>
                <input id="swal-input2" 
                       class="form-control-underline" 
                       placeholder="Enter description (optional)" 
                       value="${c.description || ''}"
                       style="width: 100%;">
              </div>
            </div>
          
        </div>
      `,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: '<i class="fas fa-save"></i> Save Changes',
      cancelButtonText: '<i class="fas fa-times"></i> Cancel',
        customClass: {
        confirmButton: 'btn m-2 btn-primary px-4',
        cancelButton: 'btn m-2 btn-danger px-4'
      },
      confirmButtonColor: '#003C5C',
      cancelButtonColor: '#6c757d',
      width: '600px',
      preConfirm: () => {
        const name = (document.getElementById('swal-input1') as HTMLInputElement).value;
        const description = (document.getElementById('swal-input2') as HTMLInputElement).value;
        const gradeId = (document.getElementById('swal-input3') as HTMLSelectElement).value;

        if (!name || !name.trim()) {
          Swal.showValidationMessage('Class name is required');
          return false;
        }

        if (!gradeId) {
          Swal.showValidationMessage('Please select a grade');
          return false;
        }

        return {
          name: name.trim(),
          description: description.trim(),
          gradeId: parseInt(gradeId)
        };
      }
    });

    if (formValues) {
      const updateClassDto: UpdateClassDto = {
        id: c.id,
        name: formValues.name,
        description: formValues.description,
        gradeId: formValues.gradeId
      };

      this.updateClass(updateClassDto);
    }
  }

  // Update the updateClass method to accept parameters
  updateClass(updateData: UpdateClassDto) {
    // Show loading
    Swal.fire({
      title: 'Updating...',
      text: 'Please wait while we update the class.',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });

    this.academicService.updateClass(updateData).subscribe({
      next: () => {
        Swal.fire('Success!', `Class "${updateData.name}" has been updated successfully.`, 'success');
        this.loadClasses();
        this.selectedClass = null; // Clear selection after update
      },
      error: (err) => {
        const msg = err.error?.message || 'Unknown error';
        Swal.fire('Error!', `Failed to update class: ${msg}`, 'error');
      }
    });
  }

  assignLearner(classId: number) {
    this.router.navigate(['admin/learners', 'assign', classId]);
  }

  logout() {
    this.router.navigate(['/homepage']);
  }

  // Add Class with SweetAlert Modal
  async openAddClassModal(): Promise<void> {
    // Prepare options for dropdowns
    const teacherOptions: { [key: string]: string } = { '': 'None (Optional)' };
    this.teachers.forEach(t => {
      teacherOptions[t.userId] = `${t.firstName} ${t.lastName}`;
    });

    const gradeOptions: { [key: string]: string } = {};
    this.gradeOptions.forEach(g => {
      gradeOptions[g] = `Grade ${g}`;
    });

    // Filter therapists by type
    const occupationalList = this.therapists.filter(t => t.specialisation.toLowerCase() === 'occupational');
    const speechList = this.therapists.filter(t => t.specialisation.toLowerCase() === 'speech');
    const physicalList = this.therapists.filter(t => t.specialisation.toLowerCase() === 'physical');

    const otOptions: { [key: string]: string } = { '': 'None (Optional)' };
    occupationalList.forEach(t => {
      otOptions[t.userId] = `${t.firstName} ${t.lastName}`;
    });

    const stOptions: { [key: string]: string } = { '': 'None (Optional)' };
    speechList.forEach(t => {
      stOptions[t.userId] = `${t.firstName} ${t.lastName}`;
    });

    const ptOptions: { [key: string]: string } = { '': 'None (Optional)' };
    physicalList.forEach(t => {
      ptOptions[t.userId] = `${t.firstName} ${t.lastName}`;
    });

    const { value: formValues } = await Swal.fire({
      title: '<h2 style="color: #003C5C; margin-bottom: 20px;">Add New Class</h2>',
      html: `
        <div style="text-align: left; max-height: 500px; overflow-y: auto; padding: 10px;">
          <!-- Class Information Section -->
            <div class="card-header bg-primary text-white rounded" style="border-radius: 2rem !important; padding: 1rem;">
              <h4 class="mb-0 text-white">Class Information</h4>
            </div>
            
            <div class="card-body p-4">
              <!-- Name and Grade Row -->
              <div class="row mb-3">
                <div class="col-md-8 mb-3 mb-md-0">
                  <label class="form-label text-muted">Class Name *:</label>
                  <input id="swal-class-name" 
                         class="form-control-underline" 
                         placeholder="e.g., Grade 1A Mathematics"
                         style="width: 100%;">
                </div>
                <div class="col-md-4 mb-3 mb-md-0">
                  <label class="form-label text-muted">Grade *:</label>
                  <select id="swal-grade" 
                          class="form-control form-select"
                          style="border-radius: 50rem !important; border: 1px solid #e0e3e7; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03); height: 44px; font-size: smaller;">
                    <option value="">Select Grade</option>
                    ${Object.entries(gradeOptions).map(([value, text]) => `<option value="${value}">${text}</option>`).join('')}
                  </select>
                </div>
              </div>
              
              <!-- Description -->
              <div class="mb-0">
                <label class="form-label text-muted">Description:</label>
                <input id="swal-class-desc" 
                       class="form-control-underline" 
                       placeholder="Brief description of the class (optional)"
                       style="width: 100%;">
              </div>
            </div>
          </div>

          <!-- Staff Assignments Section -->
            <div class="card-header bg-primary text-white rounded" style="border-radius: 2rem !important; padding: 1rem;">
              <h4 class="mb-0 text-white">Staff Assignments (Optional)</h4>
            </div>
            <div class="card-body p-4">
              <!-- Teacher Assignment -->
              <div class="row mb-3">
                <div class="col-md-12 mb-3 mb-md-0">
                  <label class="form-label text-muted">Class Teacher:</label>
                  <select id="swal-teacher" 
                          class="form-control form-select"
                          style="border-radius: 50rem !important; border: 1px solid #e0e3e7; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03); height: 44px; font-size: smaller;">
                    ${Object.entries(teacherOptions).map(([value, text]) => `<option value="${value}">${text}</option>`).join('')}
                  </select>
                </div>
              </div>
              
              <!-- Therapists Row -->
              <div class="row mb-3">
                <h4>Assign Therapists (Optional)</h4>
              </div>
              <div class="row mb-0">
                <div class="col-md-4 mb-3 mb-md-0">
                  <label class="form-label text-muted">OT:</label>
                  <select id="swal-ot" 
                          class="form-control form-select"
                          style="border-radius: 50rem !important; border: 1px solid #e0e3e7; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03); height: 44px; font-size: smaller;">
                    ${Object.entries(otOptions).map(([value, text]) => `<option value="${value}">${text}</option>`).join('')}
                  </select>
                </div>
                
                <div class="col-md-4 mb-3 mb-md-0">
                  <label class="form-label text-muted">Speech:</label>
                  <select id="swal-st" 
                          class="form-control form-select"
                          style="border-radius: 50rem !important; border: 1px solid #e0e3e7; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03); height: 44px; font-size: smaller;">
                    ${Object.entries(stOptions).map(([value, text]) => `<option value="${value}">${text}</option>`).join('')}
                  </select>
                </div>
                
                <div class="col-md-4 mb-3 mb-md-0">
                  <label class="form-label text-muted">Physio:</label>
                  <select id="swal-pt" 
                          class="form-control form-select"
                          style="border-radius: 50rem !important; border: 1px solid #e0e3e7; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03); height: 44px; font-size: smaller;">
                    ${Object.entries(ptOptions).map(([value, text]) => `<option value="${value}">${text}</option>`).join('')}
                  </select>
                </div>
              </div>
            </div>
      `,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: '<i class="fas fa-plus"></i> Create Class',
      customClass: {
        confirmButton: 'btn m-2 btn-primary px-4',
        cancelButton: 'btn m-2 btn-danger px-4'
      },
      cancelButtonText: '<i class="fas fa-times"></i> Cancel',
      confirmButtonColor: '#003C5C',
      cancelButtonColor: '#6c757d',
      width: '800px',
      preConfirm: () => {
        const name = (document.getElementById('swal-class-name') as HTMLInputElement).value;
        const description = (document.getElementById('swal-class-desc') as HTMLInputElement).value;
        const grade = (document.getElementById('swal-grade') as HTMLSelectElement).value;
        const teacherId = (document.getElementById('swal-teacher') as HTMLSelectElement).value;
        const otId = (document.getElementById('swal-ot') as HTMLSelectElement).value;
        const stId = (document.getElementById('swal-st') as HTMLSelectElement).value;
        const ptId = (document.getElementById('swal-pt') as HTMLSelectElement).value;

        if (!name || !name.trim()) {
          Swal.showValidationMessage('Class name is required');
          return false;
        }

        if (!grade) {
          Swal.showValidationMessage('Please select a grade');
          return false;
        }

        return {
          name: name.trim(),
          description: description.trim(),
          gradeId: parseInt(grade),
          teacherId: teacherId || null,
          otId: otId || null,
          stId: stId || null,
          ptId: ptId || null
        };
      }
    });

    if (formValues) {
      this.createClassWithAssignments(formValues);
    }
  }

  // Create class and handle assignments
  createClassWithAssignments(data: any) {
    // Show loading
    Swal.fire({
      title: 'Creating Class...',
      text: 'Please wait while we create the class and assign staff.',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });

    const newClass: CreateClassDto = {
      name: data.name,
      description: data.description,
      gradeId: data.gradeId
    };

    // First create the class
    this.academicService.createClass(newClass).subscribe({
      next: (createdClass: ClassDto) => {
        // Class created successfully, now handle assignments
        this.handleClassAssignments(createdClass.id, data);
      },
      error: (err) => {
        const msg = err.error?.message || 'Unknown error';
        Swal.fire('Error!', `Failed to create class: ${msg}`, 'error');
      }
    });
  }

  // Handle all the assignments after class creation
  private async handleClassAssignments(classId: number, data: any) {
    const assignments: Promise<any>[] = [];
    const assignmentResults: string[] = [];

    try {
      // Assign Teacher
      if (data.teacherId) {
        assignments.push(
          firstValueFrom(this.academicService.assignTeacher(classId, data.teacherId))
            .then(() => assignmentResults.push('✓ Teacher assigned'))
            .catch(() => assignmentResults.push('✗ Teacher assignment failed'))
        );
      }

      // Assign OT
      if (data.otId) {
        assignments.push(
          firstValueFrom(this.academicService.assignOccupationalTherapist(classId, data.otId))
            .then(() => assignmentResults.push('✓ Occupational Therapist assigned'))
            .catch(() => assignmentResults.push('✗ OT assignment failed'))
        );
      }

      // Assign ST
      if (data.stId) {
        assignments.push(
          firstValueFrom(this.academicService.assignSpeechTherapist(classId, data.stId))
            .then(() => assignmentResults.push('✓ Speech Therapist assigned'))
            .catch(() => assignmentResults.push('✗ ST assignment failed'))
        );
      }

      // Assign PT
      if (data.ptId) {
        assignments.push(
          firstValueFrom(this.academicService.assignPhysicalTherapist(classId, data.ptId))
            .then(() => assignmentResults.push('✓ Physical Therapist assigned'))
            .catch(() => assignmentResults.push('✗ PT assignment failed'))
        );
      }

      // Wait for all assignments to complete
      await Promise.all(assignments);

      // Show success message with assignment results
      const resultMessage = assignmentResults.length > 0 
        ? `Class "${data.name}" created successfully!\n\nAssignments:\n${assignmentResults.join('\n')}`
        : `Class "${data.name}" created successfully!`;

      Swal.fire('Success!', resultMessage, 'success');
      this.loadClasses();
      this.loadTeachers();
      this.loadTherapists();

    } catch (error) {
      Swal.fire('Partial Success', 
        `Class "${data.name}" was created, but some assignments may have failed.\n\n${assignmentResults.join('\n')}`, 
        'warning'
      );
      this.loadClasses();
    }
  }
}
