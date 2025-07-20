import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-consultation',
  standalone: false,
  templateUrl: './consultation.component.html',
  styleUrl: './consultation.component.scss'
})
export class ConsultationComponent {

  form: FormGroup;
  error: string | null = null;
  success: string | null = null;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      employeeId: ['', Validators.required],
      consultationId: ['', Validators.required],
      availableDate: ['', Validators.required],
      availableTime: ['', Validators.required],
      duration: ['', [Validators.required, Validators.min(1)]],
      reason: ['', Validators.required],
      notes: [''],
      status: ['', Validators.required]
    });
  }
  onSubmit() {
    if (this.form.valid) {
      // Handle form submission logic here
      this.success = 'Consultation created successfully!';
      this.error = null;
    } else {
      this.error = 'Please fill in all required fields.';
      this.success = null;
    }
  }
}


