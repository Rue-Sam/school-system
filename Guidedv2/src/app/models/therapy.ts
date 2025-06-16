//DIAGNOSIS INTERFACES
export interface Diagnosis {
  id?: number;
  name: string;
  mobility: string;
  onSet: string;
  communicationType: string;
}


//MEDICAL FILE INTERFACES
export interface CreateFullMedicalFileDto {
  medicalAidScheme: string;
  placeOfBirth: string;
  birthHistory: string;
  allergy: string;
  specialistSeen: string;
  physicalDevelopment: string;
  hospitalisations: {
    date: string;
    hospitalDiagnosis: string;
    description: string;
  }[];
}

export interface MedicalFile {
  medicalFileId: number;
  timestamp: string;
  medicalAidScheme: string;
  learnerId: string;
  medicalHistoryId: number;
  // (you can add attachments here if you like)
}
export interface MedicalHistory {
  medicalHistoryId: number;
  placeOfBirth: string;
  birthHistory: string;
  allergy: string;
  specialistSeen: string;
  physicalDevelopment: string;
}

export interface HospitalisationHistory {
  id: number;
  date: string; // ISO
  hospitalDiagnosis: string;
  description: string;
  medicalHistoryId: number;
}

export interface MedicalFileAttachment {
  medicalFileAttachmentId: number;
  filepath: string;
  description?: string;
  uploadedDate: string; // ISO
}

//THERAPY INTERFACES
export enum PlanStatus {
  Active = 'Active',
  Pending = 'Pending',
  Completed = 'Completed',
  Cancelled = 'Cancelled'
}

export enum PlanProgress {
  NotStarted = 'Not Started',
  InProgress = 'In Progress',
  Completed = 'Completed'
}

export enum TherapyType {
  Group = 'Group',
  Individual = 'Individual'
}

export enum TherapyDiagnosis {
  SB1 = 'Spina Bifida: Occulta',
  SB2 = 'Spina Bifida: Meningocele',
  SB3 = 'Spina Bifida: Myelomeningocele',
  CP1 = 'Cerebral Palsy: Spastic Diplegia',
  CP2 = 'Cerebral Palsy: Spastic Hemiplegia',
  CP3 = 'Cerebral Palsy: Spastic Quadriplegia',
  CP4 = 'Cerebral Palsy: Athetoid',
  CP5 = 'Cerebral Palsy: Ataxic',
  CP6 = 'Cerebral Palsy: Mixed',
  OS1 = 'Osteogenesis Imperfecta: Type I',
  OS2 = 'Osteogenesis Imperfecta: Type II',
  OS3 = 'Osteogenesis Imperfecta: Type III',
  OS4 = 'Osteogenesis Imperfecta: Type IV',
  BruckSyndrome = 'Bruck Syndrome',
  Dwarfism1 = 'Dwarfism: Achondroplasia',
  Dwarfism2 = 'Dwarfism: Spondyloepiphyseal Dysplasia',
  Dwarfism3 = 'Dwarfism: Diastrophic Dysplasia',
  Dwarfism4 = 'Dwarfism: Pseudoachondroplasia',
  Dwarfism5 = 'Dwarfism: Metaphyseal Dysplasia',
  Amelia = 'Phocomelia/Amelia',
  SpinalCordInjury = 'Spinal Cord Injury',
  LimbLoss = 'Limb Loss',
  MD1 = 'Muscular Dystrophy: Duchenne',
  MD2 = 'Muscular Dystrophy: Becker',
  MD3 = 'Muscular Dystrophy: Mixed',
  Stroke1 = 'Stroke: Secondary to Epilepsy',
  Stroke2 = 'Stroke: Secondary to HIV',
}

export enum TherapyMobility {
  type1 = 'No impairment',
  type2 = 'Mild difficulty: Waddling gait or joint pain',
  type3 = 'Moderate impairment: Braces or walkers needed',
  type4 = 'Severe impairment: Requires wheelchair',
  type5 = 'Lower limb loss: Requires prosthetics or wheelchair',
  type6 = 'Upper limb loss: Adaptive tools or assistance',
  type7 = 'Joint contractures: Limited range of motion',
  type8 = 'Muscle weakness: Progressive loss of mobility',
  type9 = 'Spasticity: Muscle tightness affecting walking',
  type10 = 'Balance/coordination issues: Ataxia',
  type11 = 'Paralysis: Complete or partial (e.g., hemiplegia, paraplegia)',
  type12 = 'Involuntary movements: Athetoid interference with gait',
}
export enum TherapyOnSet {
  type1 = 'Congenital',             // Present at birth
  type2 = 'Early Childhood',         // Diagnosed typically within the first 2–5 years
  type3 = 'Late Childhood',          // Typically manifests between 6–12 years
  type4 = 'Adolescence',            // Emerges between ages 13–18
  type5 = 'Acquired PostInjury'     // Due to injury, trauma, or medical event (e.g., stroke)
}
export enum TherapyCommunication {
  type1 = 'No impairment',
  type2 = 'Cognitive Delays',
  type3 = 'Speech/Language Disorders',
  type4 = 'Speech Delays',
  type5 = 'Severe impairment: Non-verbal',
  type6 = 'Severe impairment: AAC-dependent',
  type7 = 'Dysarthria: difficulty using speech muscles',
  type8 = 'Speech Slurred',
  type9 = 'Aphasia: difficulty with speech/language',
}

export interface TherapyPlan {
  therapyPlanId: number;
  therapyPlanCategory: string;
  objective: string;
  strategy: string;
  planStatus: PlanStatus;
  therapyType: TherapyType;
  startDate: string; // ISO string
  endDate: string;   // ISO string
  classId: number;
  therapistId: string;
  diagnosisId: number;
  milestones: Milestone[];
  diagnosis: DiagnosisDto[];
}

export interface Milestone {
  milestoneId?: number;
  milestoneName: string;
  description: string;
  progress: PlanProgress;
  therapyPlanId?: number;
}

export interface DiagnosisDto {
  diagnosisId: number;
  diagnosisName: TherapyDiagnosis;
  mobility: TherapyMobility;
  onSet: string;
  communication: TherapyCommunication;
}
