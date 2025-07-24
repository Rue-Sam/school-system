import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Medication } from '../../../models/medication';
import { MedicationService } from '../../../services/medication.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';


@Component({
  selector: 'nurse-medication-modal',
  standalone: false,
  templateUrl: './medication-modal.component.html',
  styleUrl: './medication-modal.component.scss'
})
export class MedicationModalComponent implements OnInit {
  medicationForm!: FormGroup;
  isEditMode: boolean = false;
  selectedFile: File | null = null;
  medicationTypes: string[] = ['Tablet', 'Capsule', 'Liquid', 'Injection', 'Other'];


  constructor(
    private medicationService: MedicationService,
    private fb: FormBuilder,
    private router: Router,
    private dialogRef: MatDialogRef<MedicationModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    
  }


  ngOnInit(): void {
    this.medicationForm = this.fb.group({
      medicationId: [null],
      medicationName: ['', Validators.required],
      description: [''],
      dosage: [''],
      medicationType: ['', Validators.required],
      initialStockCount: [0, [Validators.required, Validators.min(0)]]
    });

    if (this.data?.medication) {
      this.isEditMode = true;
      this.medicationForm.patchValue({
        ...this.data.medication,
        initialStockCount: this.data.medication.stockCount || 0
      });
    }
  }



  onSubmit(): void {
    if (this.medicationForm.invalid) return;

    const payload = this.medicationForm.value;

    if (this.isEditMode) {
      this.medicationService.updateMedication(payload.medicationId, payload).subscribe({
        next: () => {
          Swal.fire('Success', 'Medication updated successfully.', 'success');
          this.dialogRef.close(true);
          this.router.navigate(['/a-medication']);
        },
        error: () => {
          Swal.fire('Error', 'Failed to update medication.', 'error');
        }
      });
    } else {
      this.medicationService.addMedication(payload).subscribe({
        next: () => {
          Swal.fire('Success', 'Medication added successfully.', 'success');
          this.dialogRef.close(true);
          this.router.navigate(['admin/medication']);
        },
        error: () => {
          Swal.fire('Error', 'Failed to add medication.', 'error');
        }
      });
    }
  }
  onCancel(): void {
    this.dialogRef.close();
  }
}
