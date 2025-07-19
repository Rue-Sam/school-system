import { Component, OnInit, Input } from '@angular/core';
import { MedicationService } from '../../../services/medication.service';
import { PrescriptionNote } from '../../../models/medication';
import { Learner } from '../../../models/user';
import { LearnerService } from '../../../services/learner.service';

@Component({
  selector: 'app-learner-prescription-notes',
  standalone: false,
  templateUrl: './learner-prescription-notes.component.html',
  styleUrl: './learner-prescription-notes.component.scss'
})
export class LearnerPrescriptionNotesComponent implements OnInit {
  learners: Learner[] = [];
  selectedLearnerId: string = '';
  notes: PrescriptionNote[] = [];
  loading = false;


  constructor(private medicationService: MedicationService,
              private learnerService: LearnerService) {}
  

  ngOnInit(): void {
    this.learnerService.getLearners().subscribe(data => {
      this.learners = data;
    });
  }

  onSelectLearner(): void {
    if (!this.selectedLearnerId) {
      this.notes = [];
      return;
    }

    this.loading = true;
    this.medicationService.getPrescriptionNotes(this.selectedLearnerId).subscribe({
      next: data => {
        this.notes = data;
        this.loading = false;
      },
      error: err => {
        console.error('Error loading notes', err);
        this.notes = [];
        this.loading = false;
      }
    });
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleString();
  }
}