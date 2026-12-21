export type ServiceCategory = 'all' | 'icu' | 'elderly' | 'wounds' | 'labs' | 'injections' | 'catheters';

export interface NursingService {
  id: string;
  title: string;
  category: ServiceCategory;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  duration?: string;
  features: string[];
  priceEstimate?: string;
  isPopular?: boolean;
}

export type UrgencyLevel = 'emergency' | 'today' | 'scheduled';

export type RequestStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';

export interface ServiceRequest {
  id: string;
  created_at: string;
  patient_name: string;
  phone: string;
  alternate_phone?: string;
  address: string;
  governorate?: string;
  service_id: string;
  service_title: string;
  urgency: UrgencyLevel;
  preferred_date?: string;
  preferred_time?: string;
  patient_age?: number;
  gender?: 'male' | 'female';
  medical_condition?: string;
  status: RequestStatus;
  assigned_specialist?: string;
  admin_notes?: string;
}

export interface LabResultItem {
  test_name: string;
  result_value: string;
  reference_range: string;
  unit: string;
  status?: 'normal' | 'high' | 'low';
}

export interface MedicalReport {
  id: string;
  report_code: string; // e.g. SND-2026-081
  created_at: string;
  patient_name: string;
  patient_phone: string;
  patient_age?: number;
  patient_gender?: 'male' | 'female';
  report_type: 'lab_test' | 'nursing_assessment' | 'wound_care' | 'icu_monitoring' | 'vital_signs';
  title: string; // e.g. "تقرير فحص وتحاليل شاملة"
  specialist_name: string; // "محمود فائق أحمد"
  diagnosis?: string;
  vital_signs?: {
    blood_pressure?: string; // 120/80
    pulse?: number; // 75
    spo2?: number; // 98%
    temperature?: number; // 37.1
    blood_sugar?: number; // 110 mg/dL
  };
  lab_results?: LabResultItem[];
  nursing_procedures?: string[]; // e.g. ["غيار جراحي معقم", "تركيب كانيولا مقاس 20G"]
  recommendations?: string;
  report_file_url?: string; // Optional link or base64 file
  is_verified: boolean;
}

