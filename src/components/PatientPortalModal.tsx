import React, { useState } from 'react';
import { X, Search, FileText, ShieldCheck, User, Eye } from 'lucide-react';
import { MedicalReport } from '../types';
import { searchPatientReports } from '../lib/supabase';

interface PatientPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onViewReport: (report: MedicalReport) => void;
}

export const PatientPortalModal: React.FC<PatientPortalModalProps> = ({
  isOpen,
  onClose,
  onViewReport
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [reports, setReports] = useState<MedicalReport[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    setHasSearched(true);
    try {
      const results = await searchPatientReports(searchQuery.trim());
      setReports(results);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 print:hidden">
      <div className="relative w-full max-w-3xl bg-[#0f1118] border-2 border-gold-500/40 rounded-3xl shadow-2xl overflow-hidden my-6">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-[#181c26] via-[#1f1910] to-[#181c26] p-5 sm:p-6 border-b border-gold-500/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center">
              <FileText className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-black text-white">
                بوابة المريض للاستعلام عن التقارير والتحاليل
              </h3>
              <p className="text-xs text-gold-400 font-medium">
                مركز سند لخدمات التمريض - ابحث برقم هاتفك أو كود التقرير
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 space-y-6">
          
          {/* Search Form */}
          <form onSubmit={handleSearch} className="space-y-3">
            <label className="block text-xs font-bold text-slate-300">
              أدخل رقم الهاتف المسجل به الطلب أو كود التقرير (مثال: 01012345678 أو SND-2026-081)
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث برقم التليفون أو كود التقرير..."
                  className="w-full bg-[#161922] border border-gold-500/30 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-gold-400 text-right"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="gold-button px-6 py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 cursor-pointer disabled:opacity-50 flex-shrink-0"
              >
                <Search className="w-4 h-4" />
                <span>{loading ? 'جاري البحث...' : 'استعلام'}</span>
              </button>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-slate-400">
              <span className="text-gold-400">تجربة سريعة بأرقام تجريبية:</span>
              <button
                type="button"
                onClick={() => setSearchQuery('01012345678')}
                className="hover:text-gold-300 underline font-mono"
              >
                01012345678
              </button>
              <span>•</span>
              <button
                type="button"
                onClick={() => setSearchQuery('SND-2026-082')}
                className="hover:text-gold-300 underline font-mono"
              >
                SND-2026-082
              </button>
            </div>
          </form>

          {/* Results Area */}
          <div className="space-y-3 pt-2">
            {loading ? (
              <div className="text-center py-10 text-slate-400 text-sm">
                جاري جلب التقارير والتحاليل الطبية...
              </div>
            ) : hasSearched && reports.length === 0 ? (
              <div className="text-center py-10 bg-[#141722] rounded-2xl border border-slate-800 space-y-2">
                <p className="text-white font-bold text-base">لم يتم العثور على أي تقارير مطابقة!</p>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  تأكد من كتابة رقم الهاتف المسجل بشكل صحيح أو تواصل مع إدارة مركز سند هاتفياً للتحقق من صدور التقرير: 01096381261
                </p>
              </div>
            ) : reports.length > 0 ? (
              <div className="space-y-3">
                <div className="text-xs font-bold text-gold-400">
                  تم العثور على ({reports.length}) تقرير وفحص طبي:
                </div>

                {reports.map((rep) => (
                  <div
                    key={rep.id}
                    className="p-4 sm:p-5 rounded-2xl bg-[#141722] border border-gold-500/25 hover:border-gold-400/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 text-right">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-black text-gold-400 bg-black/40 px-2 py-0.5 rounded border border-gold-500/20">
                          {rep.report_code}
                        </span>
                        <span className="text-xs text-slate-400">
                          {new Date(rep.created_at).toLocaleDateString('ar-EG')}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded font-bold">
                          <ShieldCheck className="w-3 h-3" />
                          معتمد
                        </span>
                      </div>

                      <h4 className="text-base font-bold text-white">
                        {rep.title}
                      </h4>

                      <div className="text-xs text-slate-300 flex flex-wrap items-center gap-3">
                        <span className="flex items-center gap-1">
                          <User className="w-3.5 h-3.5 text-gold-400" />
                          المريض: {rep.patient_name}
                        </span>
                        <span>•</span>
                        <span className="text-gold-300">
                          الأخصائي: {rep.specialist_name}
                        </span>
                      </div>

                      {rep.vital_signs && (
                        <div className="text-[11px] text-slate-400 flex items-center gap-2 pt-1 font-mono">
                          <span>ضغط: {rep.vital_signs.blood_pressure || '--'}</span>
                          <span>|</span>
                          <span>أكسجين: {rep.vital_signs.spo2 != null ? `${rep.vital_signs.spo2}%` : '--'}</span>
                          <span>|</span>
                          <span>نبض: {rep.vital_signs.pulse != null ? `${rep.vital_signs.pulse} BPM` : '--'}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex-shrink-0">
                      <button
                        onClick={() => {
                          onViewReport(rep);
                          onClose();
                        }}
                        className="w-full sm:w-auto gold-button px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                      >
                        <Eye className="w-4 h-4" />
                        <span>عرض وطباعة التقرير</span>
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-slate-400 text-xs">
                أدخل رقم الهاتف للوصول السريع لتقارير العناية المركزة والتحاليل المخبرية المعتمدة.
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};

