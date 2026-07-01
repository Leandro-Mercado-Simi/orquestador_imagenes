export type Sex = "MALE" | "FEMALE" | "OTHER";
export type OrderSetting = "En Cama" | "En Efector";
export type Modality = "CT" | "MR" | "US" | "DX" | "MG" | "XA" | "NM" | "PT";
export type OrderState = "Pendiente" | "En Proceso" | "Finalizada" | "Cancelada";
export type MedicalPriority = "Crítico" | "Urgente" | "Prioritario" | "Rutina";

export interface PatientInfo {
  name: string;
  lastname: string;
  pseudonym: string;
  dni: string;
  dob: string;
  sex: Sex;
}

export interface OrderDetails {
  modality: Modality;
  description: string;
  location: string;
  study_setting: OrderSetting;
  diagnosis: string;
  observations?: string | null;
  date: string; // ISO datetime
  requesting_physician: string;
  original_priority: string;
  triage_priority: MedicalPriority;
  state: OrderState;
}

export interface MedicalOrderRead {
  id: number;
  external_id: string;
  source_system: string;
  created_at: string; // ISO datetime
  was_notified: boolean;
  patient: PatientInfo;
  order: OrderDetails;
}

export interface MedicalOrderPagination {
  items: MedicalOrderRead[];
  total: number;
}

export interface NotificationRead {
  id: number;
  medical_order_id: number;
  pseudonym_hash: string;
  status: string;
  payload_sent: string;
  sent_at: string;
  error_message?: string | null;
  patient_name?: string | null;
  patient_lastname?: string | null;
}
