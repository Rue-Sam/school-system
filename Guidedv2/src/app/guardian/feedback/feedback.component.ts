import { Component } from '@angular/core';
import { GuardianService } from '../../services/guardian.service';
import { Feedback } from '../../models/guardian';

@Component({
  selector: 'app-feedback',
  standalone: false,
  templateUrl: './feedback.component.html',
  styleUrl: './feedback.component.scss'
})
export class FeedbackComponent {
  feedbackTypes: string[] = [
  'Medication Concern',
  'Routine Issue',
  'Equipment Problem',
  'Consultation Request',
  'Other'
];

selectedType: string = '';
showCustomType: boolean = false;

feedback: Feedback = {
    feedbackType: '',
    description: '',
    learnerId: ''
  };

message: string = '';
  learnerId = ''; // you can pull this from localStorage or input

  constructor(private guardianService: GuardianService) {
    const storedLearner = localStorage.getItem('loggedlearner');
    if (storedLearner) {
      const learner = JSON.parse(storedLearner);
      this.feedback.learnerId = learner.learnerId;
    }
  }
  onTypeChange(event: any): void {
  const value = event.target.value;
  if (value === 'Custom') {
    this.showCustomType = true;
    this.feedback.feedbackType = ''; // wait for user to type
  } else {
    this.showCustomType = false;
    this.feedback.feedbackType = value;
  }
}


  submitFeedback(): void {
    this.guardianService.submitFeedback(this.feedback).subscribe({
      next: (res) => {
        this.message = 'Feedback submitted successfully.';
        this.feedback.feedbackType = '';
        this.feedback.description = '';
      },
      error: (err) => {
        this.message = 'Failed to submit feedback.';
        console.error(err);
      }
    });
  }
}
