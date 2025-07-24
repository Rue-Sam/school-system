import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Learner } from '../../../models/user';
import { LearnerService } from '../../../services/learner.service';
import { TherapyDiagnosis, TherapyMobility, TherapyCommunication, TherapyOnSet} from '../../../models/therapy';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-editlearner',
  standalone: false,
  templateUrl: './editlearner.component.html',
  styleUrl: './editlearner.component.scss'
})
export class EditlearnerComponent implements OnInit {
  learnerId: string = '';
  learner: Learner = {
    userName: '',
    password: '',
    email: '',
    profilePicture: '',
    statusId: 1,
    firstName: '',
    lastName: '',
     dateOfBirth: '', // ✅ as string
    gender: '',
    address: '',
    homeLanguage: '',
    curriculum: '',
    classId: 0,
    guardian: { name: '', occupation: '', physicalAddress: '', postalAddress: '', workPhoneNumber: '', cellPhoneNumber: '' },
    diagnosis: { name: '', mobility: '', onSet: '', communicationType: '' }
  };
today = new Date().toISOString().split('T')[0];
 diagnosisOptions = Object.values(TherapyDiagnosis);
  mobilityOptions = Object.values(TherapyMobility);
  communicationOptions = Object.values(TherapyCommunication);
  onSetOptions = Object.values(TherapyOnSet);

constructor(
    private route: ActivatedRoute,
    private learnerService: LearnerService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.learnerId = this.route.snapshot.paramMap.get('id')!;
    this.learnerService.getLearnerById(this.learnerId).subscribe({
      next: (data) => {
        this.learner = data;
  
        // Format dateOfBirth to yyyy-MM-dd for the input field
        if (this.learner.dateOfBirth) {
          this.learner.dateOfBirth = new Date(this.learner.dateOfBirth).toISOString().split('T')[0];
        }
      },
      error: () => alert('Failed to load learner.')
    });
  }
  updateLearner() {
    if (this.learner) {
      this.learnerService.updateLearner(this.learnerId, this.learner).subscribe({
        next: () => {
          alert('Learner updated successfully');
          this.router.navigate(['learners']);
        },
        error: () => alert('Update failed')
      });
    }
  }
   cancel() {
    // Add your cancel logic here, e.g., navigate back or reset form
    // Example: window.history.back();
    this.router.navigate(['admin/learners']);
  }

}
