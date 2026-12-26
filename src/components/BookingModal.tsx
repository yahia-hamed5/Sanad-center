import React, { useState, useEffect } from 'react';
import { X, Shield, CheckCircle2, MessageSquare } from 'lucide-react';
import { NursingService, ServiceRequest, UrgencyLevel } from '../types';
import { NURSING_SERVICES, CENTER_INFO } from '../data/mockData';
import { insertServiceRequest } from '../lib/supabase';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedService?: NursingService | null;
  onSuccessNotification?: (msg: string) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  selectedService,
  onSuccessNotification
}) => {
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [alternatePhone, setAlternatePhone] = useState('');
  const [address, setAddress] = useState('');
  const [governorate, setGovernorate] = useState('الجيزة');
  const [serviceId, setServiceId] = useState('');
  const [urgency, setUrgency] = useState<UrgencyLevel>('emergency');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [patientAge, setPatientAge] = useState<string>('');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [medicalCondition, setMedicalCondition] = useState('');

  const [loading, setLoading] = useState(false);
  const [submittedData, setSubmittedData] = useState<ServiceRequest | null>(null);

  useEffect(() => {
    if (selectedService) {
      setServiceId(selectedService.id);
    } else if (NURSING_SERVICES.length > 0 && !serviceId) {
      setServiceId(NURSING_SERVICES[0].id);
    }
  }, [selectedService]);

  if (!isOpen) return null;

  const currentService = NURSING_SERVICES.find(s => s.id === serviceId) || NURSING_SERVICES[0];

  const buildWhatsAppUrl = (data: {
    id?: string;
    patient_name: string;
    phone: string;
    alternate_phone?: string;
    service_title: string;
    urgency: UrgencyLevel;
    preferred_date?: string;
    preferred_time?: string;
    governorate?: string;
    address: string;
    patient_age?: number;
    gender?: 'male' | 'female';
    medical_condition?: string;
  }) => {
    const urgencyLabel =
      data.urgency === 'emergency'
        ? 'حالة طارئة عاجلة'
        : data.urgency === 'today'
        ? 'خلال اليوم'
        : 'موعد محدد';

    const genderLabel = data.gender === 'female' ? 'أنثى' : 'ذكر';
    const fullAddress =
      data.governorate && data.governorate !== 'منطقة أخرى'
        ? `${data.governorate} - ${data.address}`
        : data.address;

    const lines: string[] = [
      '*طلب خدمة تمريض منزلي - مركز سند*',
      '━━━━━━━━━━━━━━━━━━━━',
      '',
      `• *اسم المريض*: ${data.patient_name}`,
      `• *رقم الهاتف*: ${data.phone}`,
    ];

    if (data.alternate_phone) {
      lines.push(`• *رقم بديل*: ${data.alternate_phone}`);
    }

    lines.push(`• *الخدمة المطلوبة*: ${data.service_title}`);
    lines.push(`• *درجة الاستعجال*: ${urgencyLabel}`);

    if (data.urgency === 'scheduled' && (data.preferred_date || data.preferred_time)) {
      const scheduleStr = [data.preferred_date, data.preferred_time].filter(Boolean).join(' - ');
      lines.push(`• *الموعد المفضل*: ${scheduleStr}`);
    }

    lines.push(`• *العنوان*: ${fullAddress}`);
    lines.push(
      data.patient_age
        ? `• *النوع*: ${genderLabel}  |  *العمر*: ${data.patient_age} سنة`
        : `• *النوع*: ${genderLabel}`
    );

    if (data.medical_condition) {
      lines.push(`• *تفاصيل الحالة*: ${data.medical_condition}`);
    }

    if (data.id) {
      lines.push(`• *كود الطلب*: ${data.id}`);
    }

    lines.push('');
    lines.push('━━━━━━━━━━━━━━━━━━━━');
    lines.push('مركز سند لخدمات التمريض المنزلي (24 ساعة)');

    return `${CENTER_INFO.whatsappLink}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !phone.trim() || !address.trim()) {
      alert('يرجى ملء الحقول الإجبارية: اسم المريض، رقم الهاتف، والعنوان بالتفصيل.');
      return;
    }

    const parsedAge = patientAge ? parseInt(patientAge, 10) : NaN;
    const requestPayload = {
      patient_name: patientName.trim(),
      phone: phone.trim(),
      alternate_phone: alternatePhone.trim() || undefined,
      address: address.trim(),
      governorate,
      service_id: serviceId,
      service_title: currentService?.title || 'خدمة تمريض عامة',
      urgency,
      preferred_date: preferredDate || undefined,
      preferred_time: preferredTime || undefined,
      patient_age: Number.isFinite(parsedAge) ? parsedAge : undefined,
      gender,
      medical_condition: medicalCondition.trim() || undefined,
      assigned_specialist: 'محمود فائق أحمد',
    };

    // Open WhatsApp immediately within the user click gesture so browsers don't block it
    const directWhatsappUrl = buildWhatsAppUrl(requestPayload);
    window.open(directWhatsappUrl, '_blank', 'noopener,noreferrer');

    setLoading(true);
    try {
      const created = await insertServiceRequest(requestPayload);

      setSubmittedData(created);
      if (onSuccessNotification) {
        onSuccessNotification('تم فتح واتساب لإرسال تفاصيل طلبك مباشرة لمركز سند!');
      }
    } catch (err) {
      console.error(err);
      alert('حدث خطأ أثناء حفظ الطلب، لكن يمكنك إكماله مباشرة عبر الواتساب.');
    } finally {
      setLoading(false);
    }
  };

  const generateWhatsAppUrl = () => {
    if (!submittedData) return CENTER_INFO.whatsappLink;
    return buildWhatsAppUrl(submittedData);
  };

  const handleReset = () => {
    setSubmittedData(null);
    setPatientName('');
    setPhone('');
    setAlternatePhone('');
    setAddress('');
    setGovernorate('الجيزة');
    setUrgency('emergency');
    setPreferredDate('');
    setPreferredTime('');
    setPatientAge('');
    setGender('male');
    setMedicalCondition('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 print:hidden">
      <div className="relative w-full max-w-2xl bg-[#0f1118] border-2 border-gold-500/40 rounded-3xl shadow-2xl overflow-hidden my-6">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-[#181c26] via-[#1f1910] to-[#181c26] p-5 sm:p-6 border-b border-gold-500/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center">
              <Shield className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-black text-white">
                طلب خدمة تمريض منزلي
              </h3>
              <p className="text-xs text-gold-400/90 font-medium">
                مركز سند - إشراف أ/ محمود فائق أحمد | خدمة 24 ساعة
              </p>
            </div>
          </div>
          <button
            onClick={handleReset}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 max-h-[80vh] overflow-y-auto">
          {submittedData ? (
            /* Success State */
            <div className="text-center py-6 space-y-5">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border-2 border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto animate-bounce">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <div className="space-y-2">
                <h4 className="text-2xl font-black text-white">تم استلام طلبكم بنجاح!</h4>
                <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                  كود الطلب: <span className="font-mono text-gold-400 font-bold bg-black/40 px-2 py-0.5 rounded">{submittedData.id}</span>
                  <br />
                  فريق مركز سند (أ/ محمود فائق) سيتصل بك هاتفياً خلال دقائق لتأكيد تحرك الأخصائي.
                </p>
              </div>

              {/* Direct WhatsApp Send Fallback */}
              <div className="bg-[#151822] p-4 rounded-2xl border border-gold-500/30 space-y-3">
                <p className="text-xs text-gold-300 font-semibold">
                  تم فتح محادثة واتساب تلقائياً برسالة طلبك. إذا لم تفتح تلقائياً، اضغط الزر بالأسفل:
                </p>
                <a
                  href={generateWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>فتح واتساب وإرسال تفاصيل الحالة</span>
                </a>
              </div>

              <div className="pt-2">
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-xl border border-slate-700 text-slate-300 hover:text-white text-xs font-bold"
                >
                  إغلاق النافذة
                </button>
              </div>
            </div>
          ) : (
            /* Booking Form */
            <form onSubmit={handleSubmit} className="space-y-5 text-right">
              
              {/* Urgency Selector */}
              <div>
                <label className="block text-xs font-bold text-gold-400 mb-2">
                  درجة استعجال الطلب:
                </label>
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setUrgency('emergency')}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      urgency === 'emergency'
                        ? 'bg-red-950/80 border-red-500 text-red-300 shadow-sm'
                        : 'bg-[#151822] border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                    <span>🚨 طارئ فوري</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setUrgency('today')}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      urgency === 'today'
                        ? 'bg-amber-950/80 border-gold-500 text-gold-300 shadow-sm'
                        : 'bg-[#151822] border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span>⚡ خلال اليوم</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setUrgency('scheduled')}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      urgency === 'scheduled'
                        ? 'bg-blue-950/80 border-blue-500 text-blue-300 shadow-sm'
                        : 'bg-[#151822] border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span>📅 موعد محدد</span>
                  </button>
                </div>
              </div>

              {/* Service Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  نوع الخدمة التمريضية المطلوبة *
                </label>
                <select
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className="w-full bg-[#161922] border border-gold-500/30 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gold-400"
                >
                  {NURSING_SERVICES.map((srv) => (
                    <option key={srv.id} value={srv.id}>
                      {srv.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Patient Name & Phones */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    اسم المريض بالكامل *
                  </label>
                  <input
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="مثال: محمد أحمد علي"
                    className="w-full bg-[#161922] border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-gold-500/60"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    رقم الهاتف للتواصل والمتابعة *
                  </label>
                  <input
                    type="tel"
                    required
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="010XXXXXXXX"
                    className="w-full bg-[#161922] border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-gold-500/60 text-right"
                  />
                </div>
              </div>

              {/* Alternate Phone & Age & Gender */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    رقم بديل للمرافق (اختياري)
                  </label>
                  <input
                    type="tel"
                    dir="ltr"
                    value={alternatePhone}
                    onChange={(e) => setAlternatePhone(e.target.value)}
                    placeholder="01XXXXXXXXX"
                    className="w-full bg-[#161922] border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-gold-500/60 text-right"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    عمر المريض
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="120"
                    value={patientAge}
                    onChange={(e) => setPatientAge(e.target.value)}
                    placeholder="مثال: 68"
                    className="w-full bg-[#161922] border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-gold-500/60"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    النوع
                  </label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as 'male' | 'female')}
                    className="w-full bg-[#161922] border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gold-500/60"
                  >
                    <option value="male">ذكر</option>
                    <option value="female">أنثى</option>
                  </select>
                </div>
              </div>

              {/* Governorate & Detailed Address */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    المنطقة / المحافظة *
                  </label>
                  <select
                    value={governorate}
                    onChange={(e) => setGovernorate(e.target.value)}
                    className="w-full bg-[#161922] border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gold-500/60"
                  >
                    <option value="الجيزة">الجيزة (الهرم، فيصل، الدقي، المهندسين)</option>
                    <option value="القاهرة">القاهرة (مدينة نصر، مصر الجديدة، المعادي)</option>
                    <option value="أكتوبر والشيخ زايد">أكتوبر والشيخ زايد</option>
                    <option value="التجمع والقاهرة الجديدة">التجمع والقاهرة الجديدة</option>
                    <option value="شبرا والقليوبية">شبرا والقليوبية</option>
                    <option value="منطقة أخرى">منطقة أخرى</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    العنوان بالتفصيل (الشارع، رقم العمارة، الدور، الشقة) *
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="مثال: شارع فيصل الرئيسي، محطة حسن محمد، عمارة 15 الدور 3"
                    className="w-full bg-[#161922] border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-gold-500/60"
                  />
                </div>
              </div>

              {/* If Scheduled Date & Time */}
              {urgency === 'scheduled' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 bg-[#141721] p-3 rounded-xl border border-slate-800">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      التاريخ المفضل للزيارة
                    </label>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full bg-[#0e1017] border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      الوقت المفضل
                    </label>
                    <input
                      type="text"
                      placeholder="مثال: 5 مساءً"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full bg-[#0e1017] border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                    />
                  </div>
                </div>
              )}

              {/* Medical Condition & Extra Notes */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  تفاصيل الحالة الصحية أو تشخيص الطبيب المعالج
                </label>
                <textarea
                  rows={3}
                  value={medicalCondition}
                  onChange={(e) => setMedicalCondition(e.target.value)}
                  placeholder="مثال: مريض سكر وضغط، يحتاج غيار جراحي بعد عملية الفتاق، أو سحب عينة تحاليل صايم وفاطر..."
                  className="w-full bg-[#161922] border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-gold-500/60"
                />
              </div>

              {/* Submit Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:flex-1 gold-button py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {loading ? (
                    <span>جاري التحويل إلى واتساب...</span>
                  ) : (
                    <>
                      <MessageSquare className="w-4 h-4" />
                      <span>تأكيد وإرسال الطلب عبر واتساب مباشرة</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl border border-slate-800 text-slate-400 hover:text-white text-xs font-bold"
                >
                  إلغاء
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};

