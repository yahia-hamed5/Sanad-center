import React from 'react';
import { X, Printer, ShieldCheck, Check, Activity, FileText } from 'lucide-react';
import { MedicalReport } from '../types';
import { CENTER_INFO } from '../data/mockData';

interface PrintableReportModalProps {
  report: MedicalReport | null;
  onClose: () => void;
}

export const PrintableReportModal: React.FC<PrintableReportModalProps> = ({ report, onClose }) => {
  if (!report) return null;

  const handlePrint = () => {
    window.print();
  };

  const getReportTypeLabel = (type: MedicalReport['report_type']) => {
    switch (type) {
      case 'icu_monitoring': return 'تقرير متابعة عناية مركزة وعلامات حيوية';
      case 'wound_care': return 'تقرير غيار جروح وقرح فراش';
      case 'lab_test': return 'نتائج تحاليل وفحوصات معملية';
      case 'nursing_assessment': return 'تقييم تمريضي شامل للحالة';
      case 'vital_signs': return 'جدول قياس ومتابعة العلامات الحيوية';
      default: return 'تقرير طبي وتمريضي رسمي';
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 print:static print:inset-auto print:overflow-visible print:p-0 print:bg-white print:block">
      
      {/* Container */}
      <div className="relative w-full max-w-4xl bg-[#0f1118] border-2 border-gold-500/40 rounded-3xl shadow-2xl overflow-hidden my-4 print:border-none print:shadow-none print:bg-white print:text-black">
        
        {/* Action Header (Hidden on Print) */}
        <div className="print:hidden bg-gradient-to-r from-[#181c26] via-[#1f1910] to-[#181c26] p-4 border-b border-gold-500/30 flex items-center justify-between">
          <div className="flex items-center gap-2 text-gold-400 font-bold text-sm">
            <FileText className="w-4 h-4" />
            <span>معاينة التقرير الطبي الرسمي - كود: {report.report_code}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="gold-button px-4 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>طباعة / حفظ PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* The Printable Document Area */}
        <div id="printable-report" className="p-6 sm:p-10 space-y-6 bg-[#0e1017] print:bg-white print:text-black text-right">
          
          {/* Document Header with Logo & Center Branding */}
          <div className="border-b-2 border-gold-500/40 pb-6 print:border-black flex flex-col sm:flex-row items-center justify-between gap-4">
            
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-2xl bg-[#141720] border-2 border-gold-500/60 p-2 flex items-center justify-center print:border-black">
                <img src="/sanad-icon.svg" alt="مركز سند" className="w-full h-full object-contain" />
              </div>
              <div>
                <h2 className="text-2xl font-black text-white print:text-black">
                  مـركـز سـنـد لـخـدمـات الـتـمـريـض
                </h2>
                <p className="text-xs text-gold-400 print:text-gray-700 font-bold tracking-wider">
                  SANAD CENTER FOR NURSING SERVICES
                </p>
                <p className="text-[11px] text-slate-400 print:text-gray-600">
                  {CENTER_INFO.slogan} • خدمات على مدار 24 ساعة
                </p>
              </div>
            </div>

            {/* Report Code & Date Stamp */}
            <div className="text-center sm:text-left bg-[#151822] print:bg-gray-100 p-3 rounded-xl border border-gold-500/30 print:border-gray-300">
              <div className="text-[11px] text-slate-400 print:text-gray-600 font-bold">كود التقرير المعتمد</div>
              <div className="text-base font-black text-gold-400 print:text-black font-mono">
                {report.report_code}
              </div>
              <div className="text-[11px] text-slate-300 print:text-gray-600 mt-1" dir="ltr">
                {new Date(report.created_at).toLocaleDateString('ar-EG', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
            </div>

          </div>

          {/* Patient Profile Bar */}
          <div className="bg-[#141722] print:bg-gray-50 border border-gold-500/30 print:border-gray-300 rounded-2xl p-4 sm:p-5">
            <div className="text-xs font-bold text-gold-400 print:text-black mb-3">بيانات المريض والفحص:</div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs sm:text-sm">
              <div>
                <span className="text-slate-400 print:text-gray-500 block text-[11px]">اسم المريض:</span>
                <span className="font-bold text-white print:text-black">{report.patient_name}</span>
              </div>
              <div>
                <span className="text-slate-400 print:text-gray-500 block text-[11px]">رقم الهاتف:</span>
                <span className="font-bold text-white print:text-black font-mono" dir="ltr">{report.patient_phone}</span>
              </div>
              <div>
                <span className="text-slate-400 print:text-gray-500 block text-[11px]">العمر / النوع:</span>
                <span className="font-bold text-white print:text-black">
                  {report.patient_age ? `${report.patient_age} سنة` : 'غير محدد'} / {report.patient_gender === 'female' ? 'أنثى' : 'ذكر'}
                </span>
              </div>
              <div>
                <span className="text-slate-400 print:text-gray-500 block text-[11px]">الأخصائي المسؤول:</span>
                <span className="font-bold text-gold-300 print:text-black">{report.specialist_name}</span>
              </div>
            </div>
          </div>

          {/* Title & Diagnostic Summary */}
          <div className="space-y-2">
            <div className="inline-block px-3 py-1 rounded-md bg-gold-500/10 print:bg-gray-200 border border-gold-500/30 print:border-gray-400 text-xs font-bold text-gold-400 print:text-black">
              {getReportTypeLabel(report.report_type)}
            </div>
            <h3 className="text-xl font-black text-white print:text-black">
              {report.title}
            </h3>
            {report.diagnosis && (
              <p className="text-sm text-slate-300 print:text-gray-800 leading-relaxed bg-[#141720] print:bg-gray-50 p-3.5 rounded-xl border border-slate-800 print:border-gray-200">
                <span className="font-bold text-gold-400 print:text-black ml-1">التشخيص والتقييم السريري:</span>
                {report.diagnosis}
              </p>
            )}
          </div>

          {/* Vital Signs Grid (If Present) */}
          {report.vital_signs && (
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-gold-400 print:text-black flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5" />
                <span>العلامات الحيوية المسجلة (Vital Signs):</span>
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                
                <div className="bg-[#141722] print:bg-gray-50 p-3 rounded-xl border border-gold-500/20 print:border-gray-300 text-center">
                  <span className="text-[11px] text-slate-400 print:text-gray-500 block">ضغط الدم</span>
                  <span className="text-base font-black text-white print:text-black font-mono">
                    {report.vital_signs.blood_pressure || '--'}
                  </span>
                  <span className="text-[10px] text-slate-500 print:text-gray-400 block">mmHg</span>
                </div>

                <div className="bg-[#141722] print:bg-gray-50 p-3 rounded-xl border border-gold-500/20 print:border-gray-300 text-center">
                  <span className="text-[11px] text-slate-400 print:text-gray-500 block">النبض</span>
                  <span className="text-base font-black text-white print:text-black font-mono">
                    {report.vital_signs.pulse || '--'}
                  </span>
                  <span className="text-[10px] text-slate-500 print:text-gray-400 block">BPM</span>
                </div>

                <div className="bg-[#141722] print:bg-gray-50 p-3 rounded-xl border border-gold-500/20 print:border-gray-300 text-center">
                  <span className="text-[11px] text-slate-400 print:text-gray-500 block">تشبع الأكسجين</span>
                  <span className="text-base font-black text-emerald-400 print:text-black font-mono">
                    {report.vital_signs.spo2 ? `${report.vital_signs.spo2}%` : '--'}
                  </span>
                  <span className="text-[10px] text-slate-500 print:text-gray-400 block">SpO2</span>
                </div>

                <div className="bg-[#141722] print:bg-gray-50 p-3 rounded-xl border border-gold-500/20 print:border-gray-300 text-center">
                  <span className="text-[11px] text-slate-400 print:text-gray-500 block">درجة الحرارة</span>
                  <span className="text-base font-black text-white print:text-black font-mono">
                    {report.vital_signs.temperature ? `${report.vital_signs.temperature} °C` : '--'}
                  </span>
                  <span className="text-[10px] text-slate-500 print:text-gray-400 block">Celsius</span>
                </div>

                <div className="bg-[#141722] print:bg-gray-50 p-3 rounded-xl border border-gold-500/20 print:border-gray-300 text-center col-span-2 sm:col-span-1">
                  <span className="text-[11px] text-slate-400 print:text-gray-500 block">السكر العشوائي</span>
                  <span className="text-base font-black text-white print:text-black font-mono">
                    {report.vital_signs.blood_sugar ? `${report.vital_signs.blood_sugar}` : '--'}
                  </span>
                  <span className="text-[10px] text-slate-500 print:text-gray-400 block">mg/dL</span>
                </div>

              </div>
            </div>
          )}

          {/* Lab Test Results Table (If Present) */}
          {report.lab_results && report.lab_results.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-gold-400 print:text-black">
                جدول نتائج التحاليل المخبرية (Laboratory Results):
              </h4>
              <div className="overflow-x-auto rounded-xl border border-gold-500/30 print:border-gray-300">
                <table className="w-full text-right text-xs sm:text-sm">
                  <thead className="bg-[#171b26] print:bg-gray-100 text-gold-300 print:text-black font-bold">
                    <tr>
                      <th className="p-3">اسم التحليل / الفحص</th>
                      <th className="p-3">النتيجة</th>
                      <th className="p-3">المعدل الطبيعي (Reference)</th>
                      <th className="p-3">الوحدة</th>
                      <th className="p-3 text-center">الحالة</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 print:divide-gray-200">
                    {report.lab_results.map((lab, idx) => (
                      <tr key={idx} className="hover:bg-[#141722] print:hover:bg-transparent">
                        <td className="p-3 font-semibold text-white print:text-black">{lab.test_name}</td>
                        <td className="p-3 font-mono font-bold text-white print:text-black">{lab.result_value}</td>
                        <td className="p-3 text-slate-400 print:text-gray-600 font-mono" dir="ltr">{lab.reference_range}</td>
                        <td className="p-3 text-slate-400 print:text-gray-600">{lab.unit}</td>
                        <td className="p-3 text-center">
                          {lab.status === 'normal' && (
                            <span className="px-2 py-0.5 rounded text-[11px] bg-emerald-950/80 print:bg-gray-100 text-emerald-400 print:text-green-700 font-bold border border-emerald-800/40">
                              طبيعي
                            </span>
                          )}
                          {lab.status === 'high' && (
                            <span className="px-2 py-0.5 rounded text-[11px] bg-red-950/80 print:bg-gray-100 text-red-400 print:text-red-700 font-bold border border-red-800/40">
                              مرتفع ▲
                            </span>
                          )}
                          {lab.status === 'low' && (
                            <span className="px-2 py-0.5 rounded text-[11px] bg-amber-950/80 print:bg-gray-100 text-amber-400 print:text-amber-700 font-bold border border-amber-800/40">
                              منخفض ▼
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Procedures Done */}
          {report.nursing_procedures && report.nursing_procedures.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-gold-400 print:text-black">
                الإجراءات والتدخلات التمريضية المنفذة:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {report.nursing_procedures.map((proc, i) => (
                  <div key={i} className="flex items-center gap-2 bg-[#141722] print:bg-gray-50 p-2.5 rounded-lg border border-slate-800 print:border-gray-200">
                    <Check className="w-3.5 h-3.5 text-gold-400 print:text-black flex-shrink-0" />
                    <span className="text-slate-300 print:text-black">{proc}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recommendations */}
          {report.recommendations && (
            <div className="p-4 rounded-xl bg-gradient-to-r from-gold-500/10 via-[#161a24] to-gold-500/10 print:bg-gray-50 border border-gold-500/30 print:border-gray-300 space-y-1">
              <div className="text-xs font-bold text-gold-400 print:text-black">
                توصيات الأخصائي وخطة المتابعة:
              </div>
              <p className="text-xs sm:text-sm text-slate-300 print:text-black leading-relaxed">
                {report.recommendations}
              </p>
            </div>
          )}

          {/* Signatures & Certification Footer */}
          <div className="pt-8 border-t-2 border-gold-500/40 print:border-black flex flex-col sm:flex-row items-center justify-between gap-6 text-xs">
            
            {/* Center Stamp */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full border-2 border-dashed border-gold-500/60 print:border-black flex items-center justify-center p-1 text-gold-400 print:text-black">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <div className="font-bold text-white print:text-black">تقرير معتمد رسمياً</div>
                <div className="text-[11px] text-slate-400 print:text-gray-500">مركز سند لخدمات التمريض المنزلي</div>
              </div>
            </div>

            {/* Specialist Signature */}
            <div className="text-center sm:text-left space-y-1">
              <div className="text-slate-400 print:text-gray-500 text-[11px]">توقيع واعتماد أخصائي الحالة:</div>
              <div className="font-bold text-base text-gold-300 print:text-black">
                {report.specialist_name}
              </div>
              <div className="text-[10px] text-slate-400 print:text-gray-600">
                أخصائي تمريض الطوارئ والعناية الحرجة
              </div>
            </div>

          </div>

          {/* Footer Note */}
          <div className="text-center text-[10px] text-slate-500 print:text-gray-500 pt-2">
            للتحقق من صحة هذا التقرير أو طلب استشارة إضافية، يرجى الاتصال بمركز سند: {CENTER_INFO.primaryPhone}
          </div>

        </div>

      </div>
    </div>
  );
};

