import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-update-password',
  standalone: false,
  templateUrl: './update-password.component.html',
  styleUrl: './update-password.component.scss'
})
export class UpdatePasswordComponent {
  // Form to update password
  form: FormGroup;
  error: string | null = null;
  success: string | null = null;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      newPassword: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).+$')  // 1 uppercase, 1 lowercase, 1 digit
      ]],
      confirmPassword: ['', Validators.required]
    });
  }

  onSubmit(): void {
    const { newPassword, confirmPassword } = this.form.value;

    if (this.form.invalid) {
      this.error = 'Please correct the errors above.';
      this.success = null;
      return;
    }

    if (newPassword !== confirmPassword) {
      this.error = 'Passwords do not match.';
      this.success = null;
      return;
    }

    // Simulate success
    this.success = 'Your password has been reset successfully.';
    this.error = null;

    // Optional: Reset the form
    this.form.reset();
  }
}
