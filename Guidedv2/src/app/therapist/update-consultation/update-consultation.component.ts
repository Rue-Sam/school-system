import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-update-consultation',
  standalone: false,
  templateUrl: './update-consultation.component.html',
  styleUrl: './update-consultation.component.scss'
})
export class UpdateConsultationComponent {
  
   form: FormGroup;
  error: string | null = null;
  success: string | null = null;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      availableDate: ['', Validators.required],
      availableTime: ['', Validators.required],
      duration: ['', [Validators.required, Validators.min(1)]],
      reasonForConsultation: ['', Validators.required],
      additionalNotes: [''],
      consultStatus: ['', Validators.required]
    });
  }

  onUpdate() {
    if (this.form.valid) {
      // Implement update logic here
      this.success = 'Consultation updated successfully!';
      this.error = null;
    } else {
      this.error = 'Please fill in all required fields.';
      this.success = null;
    }
  }
}
