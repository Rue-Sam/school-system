import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Medication } from '../../../models/medication';

@Component({
  selector: 'app-medication-modal',
  standalone: false,
  templateUrl: './medication-modal.component.html',
  styleUrl: './medication-modal.component.scss'
})
export class MedicationModalComponent implements OnInit {
  medicationForm: FormGroup;
  isEditMode: boolean = false;
  selectedFile: File | null = null;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<MedicationModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Medication | null
  ) {
    this.isEditMode = !!data;
    this.medicationForm = this.fb.group({
      medicationName: [data?.medicationName || '', Validators.required],
      description: [data?.description || ''],
      dosage: [data?.dosage || ''],
      medicationType: [data?.medicationType || ''],
      file: [null]
    });
  }

  ngOnInit(): void {}

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input?.files?.length) {
      this.selectedFile = input.files[0];
    }
  }

  onSubmit(): void {
    const formValue = this.medicationForm.value;
    const formData = new FormData();
    formData.append('medicationName', formValue.medicationName);
    formData.append('description', formValue.description);
    formData.append('dosage', formValue.dosage);
    formData.append('medicationType', formValue.medicationType);

    if (this.selectedFile) {
      formData.append('file', this.selectedFile);
    }

    this.dialogRef.close(formData);
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
