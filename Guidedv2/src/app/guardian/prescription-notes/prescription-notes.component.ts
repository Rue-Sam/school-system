import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

import { GuardianService } from '../../services/guardian.service';
import { PrescriptionNote } from '../../models/guardian';
import { Observable } from 'rxjs';
import { MedicationService } from '../../services/medication.service';
declare var window: any;

@Component({
  selector: 'app-prescription-notes',
  standalone: false,
  templateUrl: './prescription-notes.component.html',
  styleUrl: './prescription-notes.component.scss'
})
export class PrescriptionNotesComponent implements OnInit {
  notes: PrescriptionNote[] = [];
  medications: any[] = [];

  learnerId: string = ''; // Load dynamically from login or route
  noteForm!: FormGroup;
  isEditing = false;
  selectedNoteId: number | null = null;
  file: File | null = null;
  filePreviewUrl: string | null = null;

  constructor(private noteService: GuardianService, private fb: FormBuilder, 
              private medicationService: MedicationService
  ) {}

 ngOnInit(): void {
  const storedLearner = localStorage.getItem('loggedlearner');
  if (storedLearner) {
    const learner = JSON.parse(storedLearner);
    this.learnerId = learner.learnerId; // Adjust key as needed
    this.loadNotes();
  }
  this.loadMedications();
  this.initForm();
}

loadMedications() {
  this.medicationService.getAllMedications().subscribe(data => {
    this.medications = data;
  });
}


  initForm() {
    this.noteForm = this.fb.group({
      medicationId: [''],
      administrationInstructions: [''],
      additionalNotes: ['']
    });
  }

  loadNotes() {
    this.noteService.getNotesByLearner(this.learnerId).subscribe(data => {
      this.notes = data;
    });
  }

  getFileUrl(path: string): string {
    return `https://localhost:7053/${path}`;
  }

  openAddModal() {
    this.noteForm.reset();
    this.isEditing = false;
    this.selectedNoteId = null;
    this.file = null;
    this.filePreviewUrl = null;

    const modal = new window.bootstrap.Modal(document.getElementById('noteFormModal'));
    modal.show();
  }

  openEditModal(note: PrescriptionNote) {
    this.noteForm.patchValue({
      medicationId: note.medicationId,
      administrationInstructions: note.administrationInstructions,
      additionalNotes: note.additionalNotes
    });

    this.isEditing = true;
    this.selectedNoteId = note.prescriptionNoteId;
    this.file = null;
    this.filePreviewUrl = this.getFileUrl(note.filePath);

    const modal = new window.bootstrap.Modal(document.getElementById('noteFormModal'));
    modal.show();
  }

  onFileChange(event: any) {
    const fileList: FileList = event.target.files;
    if (fileList.length > 0) {
      this.file = fileList[0];
      this.filePreviewUrl = URL.createObjectURL(this.file);
    }
  }

  submitNote() {
    const formData = new FormData();
    formData.append('medicationId', this.noteForm.get('medicationId')?.value);
    formData.append('administrationInstructions', this.noteForm.get('administrationInstructions')?.value);
    formData.append('additionalNotes', this.noteForm.get('additionalNotes')?.value);
    if (!this.isEditing) formData.append('learnerId', this.learnerId);
    if (this.file) formData.append('file', this.file);
    if (this.isEditing && this.selectedNoteId) {
      formData.append('prescriptionNoteId', this.selectedNoteId.toString());
      this.noteService.updateNote(this.selectedNoteId, formData).subscribe(() => this.loadNotes());
    } else {
      this.noteService.addNote(formData).subscribe(() => this.loadNotes());
    }

    window.bootstrap.Modal.getInstance(document.getElementById('noteFormModal')).hide();
  }
}