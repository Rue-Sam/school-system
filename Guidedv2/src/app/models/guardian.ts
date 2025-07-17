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
