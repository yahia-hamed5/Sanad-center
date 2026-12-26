import { createClient } from '@supabase/supabase-js';
import { ServiceRequest, MedicalReport } from '../types';
import { INITIAL_REQUESTS, INITIAL_REPORTS } from '../data/mockData';

// Supabase environment variables from Vite
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  supabaseUrl.startsWith('https://') && 
  supabaseAnonKey.length > 20
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// LocalStorage Keys for resilient fallback
const STORAGE_REQUESTS_KEY = 'sanad_service_requests_v1';
const STORAGE_REPORTS_KEY = 'sanad_medical_reports_v1';

const ALLOWED_SPECIALISTS = ['محمود فائق أحمد', 'فريق تمريض مركز سند'];

// Normalize specialist names from legacy cached records
const sanitizeSpecialistName = (name?: string): string | undefined => {
  if (!name) return name;
  return ALLOWED_SPECIALISTS.includes(name) ? name : 'محمود فائق أحمد';
};

// Initialize LocalStorage with rich mock data if empty
const getStoredRequests = (): ServiceRequest[] => {
  try {
    const raw = localStorage.getItem(STORAGE_REQUESTS_KEY);
    if (raw) {
      const parsed: ServiceRequest[] = JSON.parse(raw);
      let changed = false;
      const cleaned = parsed.map(item => {
        const sanitized = sanitizeSpecialistName(item.assigned_specialist);
        if (sanitized !== item.assigned_specialist) {
          changed = true;
          return { ...item, assigned_specialist: sanitized };
        }
        return item;
      });
      if (changed) saveStoredRequests(cleaned);
      return cleaned;
    }
    localStorage.setItem(STORAGE_REQUESTS_KEY, JSON.stringify(INITIAL_REQUESTS));
    return INITIAL_REQUESTS;
  } catch (err) {
    console.error('LocalStorage error:', err);
    return INITIAL_REQUESTS;
  }
};

const saveStoredRequests = (data: ServiceRequest[]) => {
  try {
    localStorage.setItem(STORAGE_REQUESTS_KEY, JSON.stringify(data));
  } catch (err) {
    console.error('LocalStorage save error:', err);
  }
};

const getStoredReports = (): MedicalReport[] => {
  try {
    const raw = localStorage.getItem(STORAGE_REPORTS_KEY);
    if (raw) {
      const parsed: MedicalReport[] = JSON.parse(raw);
      let changed = false;
      const cleaned = parsed.map(item => {
        const sanitized = sanitizeSpecialistName(item.specialist_name) || 'محمود فائق أحمد';
        if (sanitized !== item.specialist_name) {
          changed = true;
          return { ...item, specialist_name: sanitized };
        }
        return item;
      });
      if (changed) saveStoredReports(cleaned);
      return cleaned;
    }
    localStorage.setItem(STORAGE_REPORTS_KEY, JSON.stringify(INITIAL_REPORTS));
    return INITIAL_REPORTS;
  } catch (err) {
    console.error('LocalStorage error:', err);
    return INITIAL_REPORTS;
  }
};

const saveStoredReports = (data: MedicalReport[]) => {
  try {
    localStorage.setItem(STORAGE_REPORTS_KEY, JSON.stringify(data));
  } catch (err) {
    console.error('LocalStorage save error:', err);
  }
};

// ----------------- SERVICE REQUESTS API -----------------

export async function fetchServiceRequests(): Promise<ServiceRequest[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('service_requests')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.warn('Supabase fetch error, fallback to local storage:', error.message);
        return getStoredRequests();
      }
      return (data as ServiceRequest[]) || [];
    } catch (err) {
      console.warn('Supabase error:', err);
      return getStoredRequests();
    }
  }
  return getStoredRequests();
}

export async function insertServiceRequest(request: Omit<ServiceRequest, 'id' | 'created_at' | 'status'>): Promise<ServiceRequest> {
  const newRequest: ServiceRequest = {
    ...request,
    id: `REQ-${Date.now().toString().slice(-5)}`,
    created_at: new Date().toISOString(),
    status: 'pending'
  };

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('service_requests')
        .insert([newRequest])
        .select()
        .single();

      if (!error && data) {
        // also cache locally
        const list = getStoredRequests();
        saveStoredRequests([data as ServiceRequest, ...list]);
        return data as ServiceRequest;
      }
      console.warn('Supabase insert failed, storing locally:', error?.message);
    } catch (err) {
      console.warn('Supabase insert error:', err);
    }
  }

  // Fallback to local storage
  const list = getStoredRequests();
  const updated = [newRequest, ...list];
  saveStoredRequests(updated);
  return newRequest;
}

export async function updateRequestStatus(
  id: string, 
  status: ServiceRequest['status'], 
  assigned_specialist?: string,
  admin_notes?: string
): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    try {
      const updatePayload: Record<string, any> = { status };
      if (assigned_specialist !== undefined) updatePayload.assigned_specialist = assigned_specialist;
      if (admin_notes !== undefined) updatePayload.admin_notes = admin_notes;

      const { error } = await supabase
        .from('service_requests')
        .update(updatePayload)
        .eq('id', id);

      if (error) console.warn('Supabase update failed:', error.message);
    } catch (err) {
      console.warn('Supabase error:', err);
    }
  }

  // Always update local cache
  const list = getStoredRequests();
  const updated = list.map(req => {
    if (req.id === id) {
      return {
        ...req,
        status,
        ...(assigned_specialist !== undefined ? { assigned_specialist } : {}),
        ...(admin_notes !== undefined ? { admin_notes } : {})
      };
    }
    return req;
  });
  saveStoredRequests(updated);
  return true;
}

export async function deleteServiceRequest(id: string): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('service_requests').delete().eq('id', id);
    } catch (err) {
      console.warn('Supabase delete error:', err);
    }
  }
  const list = getStoredRequests();
  saveStoredRequests(list.filter(item => item.id !== id));
  return true;
}

// ----------------- MEDICAL REPORTS & LAB TESTS API -----------------

export async function fetchMedicalReports(): Promise<MedicalReport[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('medical_reports')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.warn('Supabase fetch reports error:', error.message);
        return getStoredReports();
      }
      return (data as MedicalReport[]) || [];
    } catch (err) {
      console.warn('Supabase reports error:', err);
      return getStoredReports();
    }
  }
  return getStoredReports();
}

export async function insertMedicalReport(report: Omit<MedicalReport, 'id' | 'created_at' | 'report_code'>): Promise<MedicalReport> {
  const codeNumber = Math.floor(1000 + Math.random() * 9000);
  const newReport: MedicalReport = {
    ...report,
    id: `REP-${Date.now().toString().slice(-5)}`,
    report_code: `SND-${new Date().getFullYear()}-${codeNumber}`,
    created_at: new Date().toISOString()
  };

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('medical_reports')
        .insert([newReport])
        .select()
        .single();

      if (!error && data) {
        const list = getStoredReports();
        saveStoredReports([data as MedicalReport, ...list]);
        return data as MedicalReport;
      }
      console.warn('Supabase report insert failed, falling back:', error?.message);
    } catch (err) {
      console.warn('Supabase report insert error:', err);
    }
  }

  const list = getStoredReports();
  const updated = [newReport, ...list];
  saveStoredReports(updated);
  return newReport;
}

export async function updateMedicalReport(report: MedicalReport): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('medical_reports').update(report).eq('id', report.id);
    } catch (err) {
      console.warn('Supabase report update error:', err);
    }
  }
  const list = getStoredReports();
  const updated = list.map(r => (r.id === report.id ? report : r));
  saveStoredReports(updated);
  return true;
}

export async function deleteMedicalReport(id: string): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('medical_reports').delete().eq('id', id);
    } catch (err) {
      console.warn('Supabase report delete error:', err);
    }
  }
  const list = getStoredReports();
  saveStoredReports(list.filter(r => r.id !== id));
  return true;
}

export async function searchPatientReports(query: string): Promise<MedicalReport[]> {
  const cleanQuery = query.trim().toLowerCase();
  if (!cleanQuery) return [];

  const digitsQuery = cleanQuery.replace(/[^0-9]/g, '');
  const allReports = await fetchMedicalReports();
  return allReports.filter(report => {
    const phoneMatch = digitsQuery.length > 0 && Boolean(report.patient_phone?.replace(/[^0-9]/g, '').includes(digitsQuery));
    const codeMatch = Boolean(report.report_code?.toLowerCase().includes(cleanQuery));
    const nameMatch = Boolean(report.patient_name?.toLowerCase().includes(cleanQuery));
    return phoneMatch || codeMatch || nameMatch;
  });
}

// ----------------- SQL SCHEMA SCRIPT FOR SUPABASE -----------------

export const SUPABASE_SQL_SCHEMA = `-- ===============================================================
-- سكريبت إنشاء جداول مركز سند لخدمات التمريض في سوبا بيز (Supabase)
-- مركز سند: إشراف أ/ محمود فائق أحمد
-- ===============================================================

-- 1. جدول طلبات التمريض المنزلية (service_requests)
CREATE TABLE IF NOT EXISTS public.service_requests (
    id TEXT PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    patient_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    alternate_phone TEXT,
    address TEXT NOT NULL,
    governorate TEXT DEFAULT 'القاهرة والجيزة',
    service_id TEXT NOT NULL,
    service_title TEXT NOT NULL,
    urgency TEXT NOT NULL DEFAULT 'today', -- 'emergency', 'today', 'scheduled'
    preferred_date TEXT,
    preferred_time TEXT,
    patient_age INTEGER,
    gender TEXT, -- 'male', 'female'
    medical_condition TEXT,
    status TEXT NOT NULL DEFAULT 'pending', -- 'pending', 'in_progress', 'completed', 'cancelled'
    assigned_specialist TEXT DEFAULT 'محمود فائق أحمد',
    admin_notes TEXT
);

-- 2. جدول التقارير الطبية والتحاليل (medical_reports)
CREATE TABLE IF NOT EXISTS public.medical_reports (
    id TEXT PRIMARY KEY,
    report_code TEXT UNIQUE NOT NULL, -- مثل SND-2026-081
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    patient_name TEXT NOT NULL,
    patient_phone TEXT NOT NULL,
    patient_age INTEGER,
    patient_gender TEXT,
    report_type TEXT NOT NULL, -- 'lab_test', 'nursing_assessment', 'wound_care', 'icu_monitoring', 'vital_signs'
    title TEXT NOT NULL,
    specialist_name TEXT NOT NULL DEFAULT 'محمود فائق أحمد',
    diagnosis TEXT,
    vital_signs JSONB,       -- { blood_pressure, pulse, spo2, temperature, blood_sugar }
    lab_results JSONB,       -- [{ test_name, result_value, reference_range, unit, status }]
    nursing_procedures JSONB,-- ["غيار جراحي معقم", "تركيب كانيولا..."]
    recommendations TEXT,
    report_file_url TEXT,
    is_verified BOOLEAN DEFAULT true
);

-- تفعيل سياسات الأمان (Row Level Security - RLS)
ALTER TABLE public.service_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.medical_reports ENABLE ROW LEVEL SECURITY;

-- السماح بالقراءة والكتابة العامة أو المقيدة
CREATE POLICY "Allow public insert to service_requests" 
    ON public.service_requests FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public read of service_requests" 
    ON public.service_requests FOR SELECT USING (true);

CREATE POLICY "Allow update service_requests" 
    ON public.service_requests FOR UPDATE USING (true);

CREATE POLICY "Allow delete service_requests" 
    ON public.service_requests FOR DELETE USING (true);

CREATE POLICY "Allow public read medical_reports" 
    ON public.medical_reports FOR SELECT USING (true);

CREATE POLICY "Allow all on medical_reports" 
    ON public.medical_reports FOR ALL USING (true);
`;

