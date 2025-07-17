import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EquipmentService } from '../../../services/equipment.service';
import { Equipment } from '../../../models/equipment';

@Component({
  selector: 'app-equipment-modal',
  standalone: false,
  templateUrl: './equipment-modal.component.html',
  styleUrl: './equipment-modal.component.scss'
})
export class EquipmentModalComponent {
  form: FormGroup;
  isEditMode: boolean = false;
constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<EquipmentModalComponent>,
    private equipmentService: EquipmentService,
    @Inject(MAT_DIALOG_DATA) public data: Equipment | null
  ) {
    this.isEditMode = !!data;

    this.form = this.fb.group({
      name: [data?.name || '', Validators.required],
      description: [data?.description || '']
    });
  }

  save(): void {
    if (this.form.invalid) return;

    const values = this.form.value;

    if (this.isEditMode && this.data) {
      const updated: Equipment = {
        ...this.data,
        name: values.name,
        description: values.description
      };
      this.equipmentService.updateEquipment(updated).subscribe(() => this.dialogRef.close(true));
    } else {
      this.equipmentService.addEquipment(values).subscribe(() => this.dialogRef.close(true));
    }
  }

  cancel(): void {
    this.dialogRef.close();
  }
}
