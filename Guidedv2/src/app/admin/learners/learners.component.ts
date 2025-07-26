import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { UserService } from '../../services/user.service';
import { LearnerService } from '../../services/learner.service';
import { Learner } from '../../models/user';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-learners',
  standalone: false,
  templateUrl: './learners.component.html',
  styleUrl: './learners.component.scss'
})
export class LearnersComponent {
  userRole: string = '';
  userName: string = '';
  learners: Learner[] = [];
  filteredLearners: Learner[] = [];
  pagedLearners: Learner[] = [];

  searchTerm = '';
  selectedCurriculum = '';
  selectedStatus = '';
  selectedGrade = '';
  pageSize = 10;
  currentPage = 1;
  totalPages = 1;

  curriculumOptions = ['CAPS', 'dCAPS', 'ECD'];
  gradeOptions = ['R', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

  selectedLearner: Learner | null = null;

  // ─── NEW: assignment mode state ─────────────────────────────────────────
  assignMode = false;                       // are we assigning learners to a class?
  classIdToAssign!: number;                 // the classId from the route
  selectedForAssign = new Set<string>();    // which learner IDs are checked

  constructor(
    private router: Router,
    private learnerService: LearnerService,
    private route: ActivatedRoute,
    private userService: UserService
  ) { }

  ngOnInit() {
    // ─── NEW: detect assign-mode from URL param "classId" ───────────────
    const cid = this.route.snapshot.paramMap.get('classId');
    if (cid) {
      this.assignMode = true;
      this.classIdToAssign = +cid;
      console.log('Assign Mode:', this.assignMode, 'Class ID:', this.classIdToAssign);
    }
    this.fetchLearners();

    const user = this.userService.getUser();
    if (user) {
      this.userName = user.userName;
      this.userRole = user.roles?.[0] || '';
    }

  }

  fetchLearners() {
    this.learnerService.getLearners().subscribe({
      next: (data) => {
        if (Array.isArray(data)) {
          this.learners = data;
        } else {
          console.warn('API response is not an array:', data);
          this.learners = [];
        }
        this.applyFilter();
      },
      error: (err) => {
        console.error('Failed to load learners:', err);
        this.learners = [];
        this.applyFilter();
      }
    });
  }

  applyFilter() {
    this.filteredLearners = this.learners.filter(l =>
      (!this.selectedCurriculum || l.curriculum === this.selectedCurriculum) &&
      (!this.selectedStatus || (this.selectedStatus === 'Active' ? l.statusId === 1 : l.statusId !== 1)) &&
      (!this.selectedGrade || l.classId.toString() === this.selectedGrade) &&
      (!this.searchTerm ||
        `${l.firstName} ${l.lastName}`.toLowerCase().includes(this.searchTerm.toLowerCase()))
    );

    this.totalPages = Math.ceil(this.filteredLearners.length / this.pageSize);
    this.currentPage = 1;
    this.updatePagedLearners();
  }

  updatePagedLearners() {
    const start = (this.currentPage - 1) * this.pageSize;
    this.pagedLearners = this.filteredLearners.slice(start, start + this.pageSize);
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePagedLearners();
    }
  }

  toggleLearnerSelection(learner: Learner) {
    if (this.assignMode) {
      // ─── GUARD against undefined learnerId ───────────────────
      const id = learner.learnerId;
      if (!id) return;                // if it's undefined, do nothing

      // now 'id' is a plain string
      if (this.selectedForAssign.has(id)) {
        this.selectedForAssign.delete(id);
      } else {
        this.selectedForAssign.add(id);
      }
    } else {
      this.selectedLearner = this.selectedLearner === learner ? null : learner;
    }
  }

  resetFilters() {
    this.searchTerm = '';
    this.selectedCurriculum = '';
    this.selectedStatus = '';
    this.selectedGrade = '';
    this.selectedLearner = null;
    this.selectedForAssign.clear();
    this.applyFilter();
  }

  // ─── NEW: confirm and send assignment request ──────────────────────────
  confirmAssign() {
    const learnerIds = Array.from(this.selectedForAssign);
    if (!this.classIdToAssign || learnerIds.length === 0) {
      return alert('Please select at least one learner before confirming.');
    }

    this.learnerService
      .assignLearnersToClass(this.classIdToAssign, learnerIds)
      .subscribe({
        next: () => {
          alert(
            `✅ Successfully assigned ${learnerIds.length} learner(s) to class #${this.classIdToAssign}.`
          );
          this.router.navigate(['/a-academicclass']);
        },
        error: err => {
          console.error('Assignment failed', err);
          const msg = err.error?.message || err.statusText || 'Unknown error';
          alert(`❌ Failed to assign learners: ${msg}`);
        }
      });
  }
  viewMedicalFile(learner: Learner) {
    const id = learner.learnerId!;
    this.learnerService.getMedicalFile(id).subscribe({
      next: () => {
        // file exists → go to view page
        this.router.navigate(['/admin/learners', id, 'file']);
      },
      error: err => {
        if (err.status === 404) {
          // no file → ask to create one
          const add = confirm(
            'This learner has no medical file. Would you like to add one?'
          );
          if (add) {
            this.router.navigate(['/admin/learners', id, 'file', 'add']);
          }
        } else {
          alert('Error checking medical file. Please try again.');
          console.error(err);
        }
      }
    });
  }

  // ─── NEW: cancel assignment and go back ───────────────────────────────
  cancelAssign() {
    this.router.navigate(['/a-academicclass']);
  }

  onPreviewUpdate(learner: any) {
    if (learner && learner.learnerId) {
       this.router.navigate(['editlearner', learner.learnerId], { relativeTo: this.route });
    } else {
      alert("Please select a learner with a valid ID.");
    }
  }
  onDeactivate(learner: Learner | null) {
    if (learner && confirm(`Deactivate ${learner.firstName}?`)) {
      // Deactivate logic here
    } else if (!learner) alert("Please select a learner.");
  }
   
  onReactivate(learner: Learner | null) {
    if (learner && confirm(`Reactivate ${learner.firstName}?`)) {
      // Reactivate logic here
    } else if (!learner) alert("Please select a learner.");
  }
  
  onDelete(learner: Learner | null) {
    if (learner && confirm(`Delete ${learner.firstName}?`)) {
      // Delete logic here
    }
  }

}
