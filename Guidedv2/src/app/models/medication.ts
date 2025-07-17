export interface Medication {
  medicationId: number;
  medicationName: string;
  description?: string;
  dosage?: string;
  medicationType?: string;
  nurseName?: string;     // From Employee (optional)
}
