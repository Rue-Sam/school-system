export interface Medication {
  medicationId: number;
  medicationName: string;
  description?: string;
  dosage?: string;
  medicationType?: string;
  nurseName?: string;     // From Employee (optional)
}
export interface PrescriptionNote {
  prescriptionNoteId: number;
  administrationInstructions: string;
  additionalNotes?: string;
  timestamp: string;
  filePath?: string;
  medicationId: number;
  medicationName: string;
  learnerId: string;
}
export interface LearnerMedication {
  medicationId: number;
  medicationName: string;
  dosage?: string;
  medicationType?: string;
  latestInstructions: string;
  prescribedOn: string;
}
