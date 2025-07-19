export interface Feedback {
  feedbackType: string;
  description: string;
  learnerId: string;
}
export interface Equipment {
  equipmentId: number;
  name: string;
  description: string;
}
export interface EquipmentIssue {
  equipmentId: number;
  reportBy: string;
  description: string;
}

export interface PrescriptionNote {
  prescriptionNoteId: number;
  medicationId: number;
  medicationName: string;
  administrationInstructions: string;
  additionalNotes: string;
  timestamp: string;
  filePath: string;
}
export interface Routine {
  routineId: number;
  taskName: string;
  description: string;
  taskForTime: string;
  repetition: string;
}
export interface MedicationLevel {
  medicationId: number;
  medicationName: string;
  medicationType: string;
  quantityAvailable: number;
}

