import { Component, OnInit } from '@angular/core';
import { LearnerMedication } from '../../../models/medication';
import { MedicationService } from '../../../services/medication.service';
import { Learner } from '../../../models/user';
import { LearnerService } from '../../../services/learner.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-learnermedication',
  standalone: false,
  templateUrl: './learnermedication.component.html',
  styleUrl: './learnermedication.component.scss'
})
export class LearnermedicationComponent implements OnInit {
  learners: Learner[] = [];
  selectedLearnerId: string = '';
  medications: LearnerMedication[] = [];

  constructor(
    private learnerService: LearnerService,
    private medicationService: MedicationService
  ) {}

  ngOnInit(): void {
    this.learnerService.getLearners().subscribe({
      next: data => this.learners = data,
      error: () => Swal.fire('Error', 'Failed to load learners.', 'error')
    });
  }

  fetchMedications(): void {
    if (!this.selectedLearnerId) {
      Swal.fire('Warning', 'Please select a learner first.', 'warning');
      return;
    }

    this.medicationService.getLearnerMedications(this.selectedLearnerId).subscribe({
      next: data => {
        this.medications = data;
        if (data.length === 0) {
          Swal.fire('Info', 'No medications found for selected learner.', 'info');
        }
      },
      error: () => {
        Swal.fire('Error', 'Failed to fetch learner medications.', 'error');
      }
    });
  }

  requestMedication(): void {
  if (!this.selectedLearnerId) {
    Swal.fire('Error', 'Please select a learner first.', 'error');
    return;
  }

  Swal.fire({
    title: 'Request Medication?',
    text: 'Are you sure you want to notify the guardian via email?',
    icon: 'question',
    showCancelButton: true,
    confirmButtonText: 'Yes, send request',
    cancelButtonText: 'Cancel'
  }).then(result => {
    if (result.isConfirmed) {
      this.medicationService.requestPrescribedMedication(this.selectedLearnerId).subscribe({
        next: (res) => Swal.fire('Sent', res.message, 'success'),
        error: (err) => Swal.fire('Error', err.error || 'Failed to send request.', 'error')
      });
    }
  });
}

}
