export interface PatientInfo {
  name: string;
  lastname: string;
  pseudonym: string;
  dni: string;
  dob: string;
  age: number;
}

export interface OrderDetails {
  modality: string;
  medical_order: string;
  location: string;
  study_setting: string;
  diagnosis: string;
  observations?: string | null;
  date: string; // ISO datetime
  internal_notes?: string | null;
  requesting_physician: string;
  is_urgent: boolean;
  is_active: boolean;
  is_critical: boolean;
  is_completed: boolean;
}

export interface MedicalOrderRead {
  id: number;
  external_id: string;
  origin: string;
  created_at: string; // ISO datetime
  was_notified: boolean;
  patient: PatientInfo;
  order: OrderDetails;
}

export interface MedicalOrderPagination {
  items: MedicalOrderRead[];
  total: number;
}
