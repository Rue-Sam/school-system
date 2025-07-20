import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-forgot-password',
  standalone: false,
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.scss'
})

export class ForgotPasswordComponent {
  form: FormGroup;
  error: string | null = null;
  message: string | null = null;
  isSubmitting = false;

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

submit(): void {
  if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
  }

  this.isSubmitting = true;
  this.error = null;
  this.message = null;

  const email = this.form.value.email;

  this.http.post('https://localhost:7053/api/User/forgot-password', { email })
    .subscribe({
      next: () => {
        this.message = 'If this email is registered, a reset link has been sent.';
        this.isSubmitting = false;
      },
      error: (err) => {
        this.error = 'Failed to send reset link.';
        console.error(err);
        this.isSubmitting = false;
      }
    });
}

}