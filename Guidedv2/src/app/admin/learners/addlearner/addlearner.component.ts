import { Component } from '@angular/core';
import { Learner } from '../../../models/user';
import { Router } from '@angular/router';
import { LearnerService } from '../../../services/learner.service';
import { TherapyDiagnosis, TherapyMobility, TherapyCommunication, TherapyOnSet} from '../../../models/therapy';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-addlearner',
  standalone: false,
  templateUrl: './addlearner.component.html',
  styleUrl: './addlearner.component.scss'
})
export class AddlearnerComponent {
  newLearner: Learner = {
    userName: '',
    password: 'password123',
    email: '',
    profilePicture: '',
    statusId: 0,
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
  error = '';
  today = new Date().toISOString().split('T')[0];

  diagnosisOptions = Object.values(TherapyDiagnosis);
  mobilityOptions = Object.values(TherapyMobility);
  communicationOptions = Object.values(TherapyCommunication);
  onSetOptions = Object.values(TherapyOnSet);

  formatDateForApi(date: any): string {
    return new Date(date).toISOString().split('T')[0]; // "yyyy-MM-dd"
  }

  constructor(private learnerService: LearnerService, private router: Router) {}
  submit(goToFile: boolean = false) {
    this.learnerService.addLearner(this.newLearner).subscribe({
      next: created => {
        // adjust to your API’s returned id field
         Swal.fire({
                      position: "top-end",
                      icon: 'success',
                      text: 'Sucessfully added ' + this.newLearner?.firstName,
                      timer: 1800, 
                      timerProgressBar: true,
                      showConfirmButton: false,
                    });
        const learnerId = created.learnerId!;
        if (goToFile) {
          this.router.navigate(['/admin/learners', learnerId, 'file', 'add']);
        } else {
          this.router.navigate(['/admin/learners']);
        }
      },
      error: err => {
        console.error(err);
        this.error = 'Failed to create learner';
      }
    });
  }
  cancel() {
    // You can reset the form or navigate away as needed
    this.router.navigate(['learners']);
  }

}
