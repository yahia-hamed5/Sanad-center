import React, { useState, useEffect } from 'react';
import { 
  Lock, 
  Unlock, 
  Shield, 
  FileText, 
  Plus, 
  Search, 
  Trash2, 
  Phone, 
  MessageSquare, 
  Clock, 
  Eye, 
  Database, 
  Copy, 
  Check, 
  X, 
  Save, 
  RefreshCw,
  LogOut
} from 'lucide-react';
import { ServiceRequest, MedicalReport, LabResultItem, RequestStatus } from '../types';
import { 
  fetchServiceRequests, 
  updateRequestStatus, 
  deleteServiceRequest, 
  fetchMedicalReports, 
  insertMedicalReport, 
  deleteMedicalReport,
  isSupabaseConfigured,
  SUPABASE_SQL_SCHEMA
} from '../lib/supabase';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  onViewReport: (report: MedicalReport) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  isOpen,
  onClose,
  onViewReport
}) => {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinCode, setPinCode] = useState('');
  const [authError, setAuthError] = useState('');

  // Active Tab: 'requests' | 'reports' | 'add_report' | 'supabase'
  const [activeTab, setActiveTab] = useState<'requests' | 'reports' | 'add_report' | 'supabase'>('requests');

  // Data States
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [reports, setReports] = useState<MedicalReport[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedSql, setCopiedSql] = useState(false);

  // New Report Form State
  const [newReportPatientName, setNewReportPatientName] = useState('');
  const [newReportPhone, setNewReportPhone] = useState('');
  const [newReportAge, setNewReportAge] = useState<string>('');
  const [newReportGender, setNewReportGender] = useState<'male' | 'female'>('male');
  const [newReportType, setNewReportType] = useState<MedicalReport['report_type']>('icu_monitoring');
  const [newReportTitle, setNewReportTitle] = useState('تقرير متابعة العلامات الحيوية والرعاية التمريضية');
  const [newReportSpecialist, setNewReportSpecialist] = useState('محمود فائق أحمد');
  const [newReportDiagnosis, setNewReportDiagnosis] = useState('');
  const [newReportRecommendations, setNewReportRecommendations] = useState('');
  
  // Vital Signs Form State
  const [bp, setBp] = useState('120/80');
  const [pulse, setPulse] = useState('75');
  const [spo2, setSpo2] = useState('98');
  const [temp, setTemp] = useState('37.0');
  const [bloodSugar, setBloodSugar] = useState('120');

  // Lab Tests Dynamic Rows
  const [labTests, setLabTests] = useState<LabResultItem[]>([
    { test_name: 'CBC - الهيموجلوبين', result_value: '13.5', reference_range: '13.0 - 17.0', unit: 'g/dL', status: 'normal' },
    { test_name: 'Random Blood Sugar (السكر العشوائي)', result_value: '120', reference_range: '70 - 140', unit: 'mg/dL', status: 'normal' }
  ]);

  // Procedures list
  const [proceduresText, setProceduresText] = useState('قياس العلامات الحيوية بدقة, غيار جراحي معقم بأحدث الغيارات الطبية, إعطاء المحاليل والعلاج بالوريد');

  // Load Data
  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const [reqData, repData] = await Promise.all([
        fetchServiceRequests(),
        fetchMedicalReports()
      ]);
      setRequests(reqData);
      setReports(repData);
    } catch (err) {
      console.error('Error loading dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadDashboardData();
    }
  }, [isAuthenticated]);

  if (!isOpen) return null;

  // Handle Login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Default PIN: 123456 or admin
    if (pinCode === '123456' || pinCode === 'admin' || pinCode === '2424') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('كلمة المرور غير صحيحة. (كلمة المرور التجريبية: 123456)');
    }
  };

  // Handle Request Status Change
  const handleStatusChange = async (id: string, newStatus: RequestStatus) => {
    await updateRequestStatus(id, newStatus);
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r));
  };

  // Handle Request Specialist Assign
  const handleAssignSpecialist = async (id: string, specialist: string) => {
    await updateRequestStatus(id, requests.find(r => r.id === id)?.status || 'in_progress', specialist);
    setRequests(prev => prev.map(r => r.id === id ? { ...r, assigned_specialist: specialist } : r));
  };

  // Handle Request Delete
  const handleDeleteRequest = async (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا الطلب؟')) {
      await deleteServiceRequest(id);
      setRequests(prev => prev.filter(r => r.id !== id));
    }
  };

  // Handle Report Delete
  const handleDeleteReport = async (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا التقرير الطبي؟')) {
      await deleteMedicalReport(id);
      setReports(prev => prev.filter(r => r.id !== id));
    }
  };

  // Lab test row operations
  const addLabTestRow = () => {
    setLabTests(prev => [
      ...prev,
      { test_name: '', result_value: '', reference_range: '', unit: '', status: 'normal' }
    ]);
  };

  const updateLabTestRow = (index: number, field: keyof LabResultItem, val: string) => {
    setLabTests(prev => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: val };
      return copy;
    });
  };

  const removeLabTestRow = (index: number) => {
    setLabTests(prev => prev.filter((_, i) => i !== index));
  };

  // Save New Report
  const handleSaveReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReportPatientName.trim() || !newReportPhone.trim() || !newReportTitle.trim()) {
      alert('يرجى ملء اسم المريض ورقم الهاتف وعنوان التقرير.');
      return;
    }

    setLoading(true);
    try {
      const procs = proceduresText
        .split(',')
        .map(p => p.trim())
        .filter(Boolean);

      const parsedAge = newReportAge ? parseInt(newReportAge, 10) : NaN;
      const parsedPulse = pulse ? parseInt(pulse, 10) : NaN;
      const parsedSpo2 = spo2 ? parseInt(spo2, 10) : NaN;
      const parsedTemp = temp ? parseFloat(temp) : NaN;
      const parsedSugar = bloodSugar ? parseInt(bloodSugar, 10) : NaN;

      const created = await insertMedicalReport({
        patient_name: newReportPatientName.trim(),
        patient_phone: newReportPhone.trim(),
        patient_age: Number.isFinite(parsedAge) ? parsedAge : undefined,
        patient_gender: newReportGender,
        report_type: newReportType,
        title: newReportTitle.trim(),
        specialist_name: newReportSpecialist,
        diagnosis: newReportDiagnosis.trim() || undefined,
        vital_signs: {
          blood_pressure: bp.trim() || undefined,
          pulse: Number.isFinite(parsedPulse) ? parsedPulse : undefined,
          spo2: Number.isFinite(parsedSpo2) ? parsedSpo2 : undefined,
          temperature: Number.isFinite(parsedTemp) ? parsedTemp : undefined,
          blood_sugar: Number.isFinite(parsedSugar) ? parsedSugar : undefined,
        },
        lab_results: labTests.filter(t => t.test_name.trim() !== ''),
        nursing_procedures: procs,
        recommendations: newReportRecommendations.trim() || undefined,
        is_verified: true
      });

      setReports(prev => [created, ...prev]);
      alert(`تم حفظ التقرير الطبي بنجاح! كود التقرير: ${created.report_code}`);
      
      // Reset form
      setNewReportPatientName('');
      setNewReportPhone('');
      setNewReportAge('');
      setNewReportGender('male');
      setNewReportType('icu_monitoring');
      setNewReportTitle('تقرير متابعة العلامات الحيوية والرعاية التمريضية');
      setNewReportSpecialist('محمود فائق أحمد');
      setNewReportDiagnosis('');
      setNewReportRecommendations('');
      setBp('120/80');
      setPulse('75');
      setSpo2('98');
      setTemp('37.0');
      setBloodSugar('120');
      setLabTests([
        { test_name: 'CBC - الهيموجلوبين', result_value: '13.5', reference_range: '13.0 - 17.0', unit: 'g/dL', status: 'normal' },
        { test_name: 'Random Blood Sugar (السكر العشوائي)', result_value: '120', reference_range: '70 - 140', unit: 'mg/dL', status: 'normal' }
      ]);
      setProceduresText('قياس العلامات الحيوية بدقة, غيار جراحي معقم بأحدث الغيارات الطبية, إعطاء المحاليل والعلاج بالوريد');
      setActiveTab('reports');
    } catch (err) {
      console.error(err);
      alert('حدث خطأ أثناء حفظ التقرير');
    } finally {
      setLoading(false);
    }
  };

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(SUPABASE_SQL_SCHEMA);
      setCopiedSql(true);
      setTimeout(() => setCopiedSql(false), 2500);
    } catch {
      alert('تعذر النسخ التلقائي، يرجى نسخ الكود يدوياً.');
    }
  };

  // Filtered lists
  const filteredRequests = requests.filter(req => {
    const matchesStatus = statusFilter === 'all' || req.status === statusFilter;
    const matchesSearch = !searchQuery || 
      req.patient_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.phone.includes(searchQuery) ||
      req.service_title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const filteredReports = reports.filter(rep => {
    if (!searchQuery) return true;
    return rep.patient_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rep.patient_phone.includes(searchQuery) ||
      rep.report_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rep.title.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 print:hidden">
      <div className="relative w-full max-w-6xl bg-[#0d0f15] border-2 border-gold-500/40 rounded-3xl shadow-2xl overflow-hidden my-4 min-h-[600px] flex flex-col">
        
        {/* Top Header Bar */}
        <div className="bg-gradient-to-r from-[#171b25] via-[#211a11] to-[#171b25] p-4 sm:p-5 border-b border-gold-500/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center">
              <Shield className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg sm:text-xl font-black text-white">
                  لوحة تحكم إدارة مركز سند
                </h3>
                <span className="text-xs bg-gold-500/20 text-gold-300 border border-gold-500/40 px-2 py-0.5 rounded font-bold">
                  أ/ محمود فائق أحمد
                </span>
              </div>
              <p className="text-xs text-slate-400">
                إدارة طلبات التمريض وإصدار التقارير الطبية والتحاليل
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Supabase Status Pill */}
            <div 
              onClick={() => setActiveTab('supabase')} 
              className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-[#131620] border border-gold-500/30 text-xs cursor-pointer hover:border-gold-400 transition-colors"
            >
              <Database className="w-3.5 h-3.5 text-gold-400" />
              {isSupabaseConfigured ? (
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Supabase متصل
                </span>
              ) : (
                <span className="text-amber-400 font-medium flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                  تخزين محلي آمن
                </span>
              )}
            </div>

            {isAuthenticated && (
              <button
                onClick={() => setIsAuthenticated(false)}
                className="p-2 text-slate-400 hover:text-red-400 rounded-lg hover:bg-slate-800 transition-colors"
                title="تسجيل الخروج"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Auth Gate or Main Dashboard Content */}
        {!isAuthenticated ? (
          /* Login Screen */
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="w-full max-w-md bg-[#131620] border border-gold-500/30 rounded-2xl p-6 sm:p-8 space-y-6 text-center">
              <div className="w-16 h-16 rounded-2xl bg-gold-500/10 border-2 border-gold-500/40 text-gold-400 flex items-center justify-center mx-auto">
                <Lock className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xl font-black text-white">تسجيل دخول الإدارة</h4>
                <p className="text-xs text-slate-400">
                  لوحة خاصة بأخصائي التمريض محمود فائق وفريق مركز سند
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4 text-right">
                <div>
                  <label className="block text-xs font-bold text-gold-400 mb-1.5">
                    الرمز السري / كلمة المرور:
                  </label>
                  <input
                    type="password"
                    autoFocus
                    value={pinCode}
                    onChange={(e) => setPinCode(e.target.value)}
                    placeholder="أدخل كلمة المرور..."
                    className="w-full bg-[#0d0f15] border border-slate-700 rounded-xl px-4 py-3 text-center text-white tracking-widest text-lg font-mono focus:outline-none focus:border-gold-500"
                  />
                  {authError && (
                    <p className="text-xs text-red-400 mt-1.5 font-medium">{authError}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full gold-button py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Unlock className="w-4 h-4" />
                  <span>دخول لوحة الإدارة</span>
                </button>
              </form>

              <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400">
                <span>رمز الدخول التجريبي: </span>
                <button
                  type="button"
                  onClick={() => setPinCode('123456')}
                  className="text-gold-400 font-mono font-bold hover:underline"
                >
                  123456
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Logged In Dashboard */
          <div className="flex-1 flex flex-col">
            
            {/* Navigation Tabs Bar */}
            <div className="bg-[#11131a] border-b border-slate-800 px-4 sm:px-6 flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto py-2.5">
                <button
                  onClick={() => setActiveTab('requests')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
                    activeTab === 'requests'
                      ? 'bg-gold-500 text-black shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Clock className="w-4 h-4" />
                  <span>طلبات التمريض ({requests.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab('reports')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
                    activeTab === 'reports'
                      ? 'bg-gold-500 text-black shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  <span>التقارير والتحاليل ({reports.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab('add_report')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
                    activeTab === 'add_report'
                      ? 'bg-gold-500 text-black shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Plus className="w-4 h-4" />
                  <span>إضافة تقرير / تحليل جديد</span>
                </button>

                <button
                  onClick={() => setActiveTab('supabase')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
                    activeTab === 'supabase'
                      ? 'bg-gold-500 text-black shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Database className="w-4 h-4" />
                  <span>إعدادات سوبا بيز (Supabase)</span>
                </button>
              </div>

              <button
                onClick={loadDashboardData}
                disabled={loading}
                className="p-2 text-slate-400 hover:text-gold-400 hover:bg-slate-800 rounded-lg transition-colors"
                title="تحديث البيانات"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>

            {/* Tab 1: Service Requests */}
            {activeTab === 'requests' && (
              <div className="p-4 sm:p-6 space-y-4 flex-1">
                
                {/* Search & Filters */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="relative w-full sm:w-80">
                    <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="بحث باسم المريض أو الهاتف..."
                      className="w-full bg-[#141722] border border-slate-800 rounded-xl pr-9 pl-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-gold-500"
                    />
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
                    {[
                      { key: 'all', label: 'الكل' },
                      { key: 'pending', label: 'قيد الانتظار' },
                      { key: 'in_progress', label: 'جاري التنفيذ' },
                      { key: 'completed', label: 'مكتمل' }
                    ].map(f => (
                      <button
                        key={f.key}
                        onClick={() => setStatusFilter(f.key)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          statusFilter === f.key
                            ? 'bg-gold-500/20 text-gold-300 border border-gold-500/50'
                            : 'bg-[#141722] text-slate-400 hover:text-white border border-slate-800'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Requests Table / Cards */}
                <div className="space-y-3">
                  {filteredRequests.length === 0 ? (
                    <div className="text-center py-12 bg-[#12141c] rounded-2xl border border-slate-800 text-slate-400 text-sm">
                      لا توجد طلبات تمريض مطابقة للبحث حالياً.
                    </div>
                  ) : (
                    filteredRequests.map(req => {
                      const whatsappText = encodeURIComponent(
                        `مرحباً ${req.patient_name}، معك أ/ محمود فائق من مركز سند لخدمات التمريض بخصوص طلبكم (${req.service_title}). نحن جاهزون لخدمتكم.`
                      );
                      const whatsappLink = `https://wa.me/20${req.phone.replace(/^0+/, '')}?text=${whatsappText}`;

                      return (
                        <div
                          key={req.id}
                          className="bg-[#131620] border border-gold-500/20 rounded-2xl p-4 sm:p-5 hover:border-gold-500/40 transition-all space-y-4"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
                            <div className="flex items-center gap-2.5">
                              <span className="font-mono text-xs font-bold bg-black/50 text-gold-400 px-2.5 py-1 rounded-md border border-gold-500/30">
                                {req.id}
                              </span>
                              <span className="text-xs text-slate-400">
                                {new Date(req.created_at).toLocaleString('ar-EG')}
                              </span>
                              
                              {/* Urgency Badge */}
                              {req.urgency === 'emergency' && (
                                <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-red-950/80 text-red-400 border border-red-800/40 animate-pulse">
                                  🚨 طارئ فوري
                                </span>
                              )}
                              {req.urgency === 'today' && (
                                <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-amber-950/80 text-amber-300 border border-amber-800/40">
                                  ⚡ اليوم
                                </span>
                              )}
                            </div>

                            {/* Status Selector */}
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-slate-400">حالة الطلب:</span>
                              <select
                                value={req.status}
                                onChange={(e) => handleStatusChange(req.id, e.target.value as RequestStatus)}
                                className={`text-xs font-bold rounded-lg px-2.5 py-1 border focus:outline-none ${
                                  req.status === 'completed'
                                    ? 'bg-emerald-950/80 text-emerald-300 border-emerald-700/50'
                                    : req.status === 'in_progress'
                                    ? 'bg-blue-950/80 text-blue-300 border-blue-700/50'
                                    : 'bg-amber-950/80 text-amber-300 border-amber-700/50'
                                }`}
                              >
                                <option value="pending">قيد الانتظار</option>
                                <option value="in_progress">جاري التنفيذ</option>
                                <option value="completed">مكتمل بنجاح</option>
                                <option value="cancelled">ملغي</option>
                              </select>
                            </div>
                          </div>

                          {/* Patient and Service details */}
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
                            <div className="space-y-1">
                              <span className="text-slate-400 text-xs block">المريض:</span>
                              <div className="font-bold text-white text-base">{req.patient_name}</div>
                              <div className="text-slate-400 text-xs">
                                {req.patient_age ? `${req.patient_age} سنة` : ''} {req.gender === 'female' ? '(أنثى)' : '(ذكر)'}
                              </div>
                            </div>

                            <div className="space-y-1">
                              <span className="text-slate-400 text-xs block">الخدمة المطلوبة:</span>
                              <div className="font-bold text-gold-300">{req.service_title}</div>
                              <div className="text-slate-400 text-xs">
                                العنوان: {req.governorate} - {req.address}
                              </div>
                            </div>

                            <div className="space-y-1">
                              <span className="text-slate-400 text-xs block">الأخصائي المسؤول:</span>
                              <select
                                value={req.assigned_specialist || 'محمود فائق أحمد'}
                                onChange={(e) => handleAssignSpecialist(req.id, e.target.value)}
                                className="w-full bg-[#181c26] border border-slate-700 rounded-lg px-2 py-1 text-xs text-white"
                              >
                                <option value="محمود فائق أحمد">محمود فائق أحمد</option>
                                <option value="فريق تمريض مركز سند">فريق تمريض مركز سند</option>
                              </select>
                            </div>
                          </div>

                          {/* Medical notes */}
                          {req.medical_condition && (
                            <div className="bg-[#181b26] p-2.5 rounded-xl border border-slate-800 text-xs text-slate-300">
                              <span className="font-bold text-gold-400 ml-1">ملاحظات الحالة:</span>
                              {req.medical_condition}
                            </div>
                          )}

                          {/* Quick Actions Row */}
                          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800/80">
                            <div className="flex items-center gap-2">
                              <a
                                href={`tel:${req.phone}`}
                                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5"
                              >
                                <Phone className="w-3.5 h-3.5 text-gold-400" />
                                <span>اتصال ({req.phone})</span>
                              </a>

                              <a
                                href={whatsappLink}
                                target="_blank"
                                rel="noreferrer"
                                className="px-3 py-1.5 rounded-lg bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-800 text-emerald-300 text-xs font-semibold flex items-center gap-1.5"
                              >
                                <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                                <span>مراسلة واتساب</span>
                              </a>
                            </div>

                            <button
                              onClick={() => handleDeleteRequest(req.id)}
                              className="text-slate-500 hover:text-red-400 p-1.5 text-xs flex items-center gap-1 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>حذف</span>
                            </button>
                          </div>

                        </div>
                      );
                    })
                  )}
                </div>

              </div>
            )}

            {/* Tab 2: Medical Reports List */}
            {activeTab === 'reports' && (
              <div className="p-4 sm:p-6 space-y-4 flex-1">
                
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="relative w-full sm:w-80">
                    <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="بحث باسم المريض، الكود، أو الهاتف..."
                      className="w-full bg-[#141722] border border-slate-800 rounded-xl pr-9 pl-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-gold-500"
                    />
                  </div>

                  <button
                    onClick={() => setActiveTab('add_report')}
                    className="w-full sm:w-auto gold-button px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>إضافة تقرير طبي جديد</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {filteredReports.length === 0 ? (
                    <div className="text-center py-12 bg-[#12141c] rounded-2xl border border-slate-800 text-slate-400 text-sm">
                      لا توجد تقارير طبية مسجلة حالياً.
                    </div>
                  ) : (
                    filteredReports.map(rep => (
                      <div
                        key={rep.id}
                        className="bg-[#131620] border border-gold-500/20 rounded-2xl p-4 sm:p-5 hover:border-gold-500/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1.5 text-right">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold bg-black/50 text-gold-400 px-2.5 py-0.5 rounded border border-gold-500/30">
                              {rep.report_code}
                            </span>
                            <span className="text-xs text-slate-400">
                              {new Date(rep.created_at).toLocaleDateString('ar-EG')}
                            </span>
                            <span className="text-xs text-slate-300">
                              بإشراف: <span className="font-bold text-gold-300">{rep.specialist_name}</span>
                            </span>
                          </div>

                          <h4 className="text-base font-bold text-white">{rep.title}</h4>
                          
                          <div className="text-xs text-slate-400 flex flex-wrap items-center gap-3">
                            <span>المريض: <strong className="text-white">{rep.patient_name}</strong></span>
                            <span>|</span>
                            <span dir="ltr">هاتف: {rep.patient_phone}</span>
                            {rep.vital_signs?.spo2 && (
                              <>
                                <span>|</span>
                                <span className="text-emerald-400 font-mono">SpO2: {rep.vital_signs.spo2}%</span>
                              </>
                            )}
                            {rep.lab_results && rep.lab_results.length > 0 && (
                              <>
                                <span>|</span>
                                <span className="text-gold-400">({rep.lab_results.length}) تحاليل مخبرية</span>
                              </>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 flex-shrink-0">
                          <button
                            onClick={() => onViewReport(rep)}
                            className="gold-button px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>معاينة وطباعة</span>
                          </button>

                          <button
                            onClick={() => handleDeleteReport(rep.id)}
                            className="p-2 text-slate-500 hover:text-red-400 rounded-lg hover:bg-slate-800 transition-colors"
                            title="حذف التقرير"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                      </div>
                    ))
                  )}
                </div>

              </div>
            )}

            {/* Tab 3: Add New Medical Report Form */}
            {activeTab === 'add_report' && (
              <div className="p-4 sm:p-6 space-y-6 flex-1 max-w-4xl mx-auto w-full">
                <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                  <div>
                    <h4 className="text-lg font-black text-white">إصدار تقرير تمريض / تحاليل جديد</h4>
                    <p className="text-xs text-slate-400">
                      سيتم حفظ التقرير في النظام ليتمكن المريض من طباعته والاستعلام عنه برقم الهاتف
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('reports')}
                    className="text-xs text-gold-400 hover:underline"
                  >
                    العودة لقائمة التقارير
                  </button>
                </div>

                <form onSubmit={handleSaveReport} className="space-y-6 text-right">
                  
                  {/* Patient Info */}
                  <div className="bg-[#141722] p-4 rounded-2xl border border-gold-500/20 space-y-4">
                    <h5 className="text-xs font-bold text-gold-400">بيانات المريض الأساسية:</h5>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-300 mb-1">اسم المريض بالكامل *</label>
                        <input
                          type="text"
                          required
                          value={newReportPatientName}
                          onChange={(e) => setNewReportPatientName(e.target.value)}
                          placeholder="مثال: إبراهيم الدسوقي"
                          className="w-full bg-[#0d0f15] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-300 mb-1">رقم الهاتف للاستعلام *</label>
                        <input
                          type="tel"
                          required
                          dir="ltr"
                          value={newReportPhone}
                          onChange={(e) => setNewReportPhone(e.target.value)}
                          placeholder="010XXXXXXXX"
                          className="w-full bg-[#0d0f15] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white text-right"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-300 mb-1">العمر</label>
                        <input
                          type="number"
                          value={newReportAge}
                          onChange={(e) => setNewReportAge(e.target.value)}
                          placeholder="العمر بالسنوات"
                          className="w-full bg-[#0d0f15] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-300 mb-1">النوع</label>
                        <select
                          value={newReportGender}
                          onChange={(e) => setNewReportGender(e.target.value as 'male' | 'female')}
                          className="w-full bg-[#0d0f15] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white"
                        >
                          <option value="male">ذكر</option>
                          <option value="female">أنثى</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-300 mb-1">الأخصائي المشرف</label>
                        <select
                          value={newReportSpecialist}
                          onChange={(e) => setNewReportSpecialist(e.target.value)}
                          className="w-full bg-[#0d0f15] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white"
                        >
                          <option value="محمود فائق أحمد">محمود فائق أحمد (طوارئ وعناية)</option>
                          <option value="فريق تمريض مركز سند">فريق تمريض مركز سند</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Report Details */}
                  <div className="bg-[#141722] p-4 rounded-2xl border border-gold-500/20 space-y-4">
                    <h5 className="text-xs font-bold text-gold-400">بيانات التقرير والتشخيص:</h5>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-300 mb-1">نوع التقرير</label>
                        <select
                          value={newReportType}
                          onChange={(e) => setNewReportType(e.target.value as any)}
                          className="w-full bg-[#0d0f15] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white"
                        >
                          <option value="icu_monitoring">متابعة عناية مركزة وعلامات حيوية</option>
                          <option value="lab_test">نتائج تحاليل وفحوصات معملية</option>
                          <option value="wound_care">غيار جروح وقرح فراش</option>
                          <option value="nursing_assessment">تقييم تمريضي شامل</option>
                          <option value="vital_signs">جدول قياس ومتابعة العلامات الحيوية</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-300 mb-1">عنوان التقرير</label>
                        <input
                          type="text"
                          required
                          value={newReportTitle}
                          onChange={(e) => setNewReportTitle(e.target.value)}
                          className="w-full bg-[#0d0f15] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">التشخيص أو التقييم السريري</label>
                      <textarea
                        rows={2}
                        value={newReportDiagnosis}
                        onChange={(e) => setNewReportDiagnosis(e.target.value)}
                        placeholder="ملخص حالة المريض واستجابته للعلاج..."
                        className="w-full bg-[#0d0f15] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white"
                      />
                    </div>
                  </div>

                  {/* Vital Signs */}
                  <div className="bg-[#141722] p-4 rounded-2xl border border-gold-500/20 space-y-4">
                    <h5 className="text-xs font-bold text-gold-400">العلامات الحيوية (Vital Signs):</h5>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
                      <div>
                        <label className="block text-slate-400 mb-1">ضغط الدم</label>
                        <input
                          type="text"
                          value={bp}
                          onChange={(e) => setBp(e.target.value)}
                          placeholder="120/80"
                          className="w-full bg-[#0d0f15] border border-slate-700 rounded-lg p-2 text-white font-mono text-center"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-400 mb-1">النبض (BPM)</label>
                        <input
                          type="number"
                          value={pulse}
                          onChange={(e) => setPulse(e.target.value)}
                          placeholder="75"
                          className="w-full bg-[#0d0f15] border border-slate-700 rounded-lg p-2 text-white font-mono text-center"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-400 mb-1">الأكسجين (SpO2 %)</label>
                        <input
                          type="number"
                          value={spo2}
                          onChange={(e) => setSpo2(e.target.value)}
                          placeholder="98"
                          className="w-full bg-[#0d0f15] border border-slate-700 rounded-lg p-2 text-white font-mono text-center"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-400 mb-1">الحرارة (°C)</label>
                        <input
                          type="text"
                          value={temp}
                          onChange={(e) => setTemp(e.target.value)}
                          placeholder="37.0"
                          className="w-full bg-[#0d0f15] border border-slate-700 rounded-lg p-2 text-white font-mono text-center"
                        />
                      </div>
                      <div className="col-span-2 sm:col-span-1">
                        <label className="block text-slate-400 mb-1">السكر (mg/dL)</label>
                        <input
                          type="number"
                          value={bloodSugar}
                          onChange={(e) => setBloodSugar(e.target.value)}
                          placeholder="120"
                          className="w-full bg-[#0d0f15] border border-slate-700 rounded-lg p-2 text-white font-mono text-center"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Lab Test Results Dynamic Table */}
                  <div className="bg-[#141722] p-4 rounded-2xl border border-gold-500/20 space-y-4">
                    <div className="flex items-center justify-between">
                      <h5 className="text-xs font-bold text-gold-400">جدول التحاليل والفحوصات المعملية:</h5>
                      <button
                        type="button"
                        onClick={addLabTestRow}
                        className="px-3 py-1 rounded-lg bg-gold-500/20 text-gold-300 border border-gold-500/40 text-xs font-bold hover:bg-gold-500/30 flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>إضافة تحليل</span>
                      </button>
                    </div>

                    <div className="space-y-2">
                      {labTests.map((t, idx) => (
                        <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 bg-[#0e1017] p-2.5 rounded-xl border border-slate-800 items-center">
                          <div className="sm:col-span-4">
                            <input
                              type="text"
                              value={t.test_name}
                              onChange={(e) => updateLabTestRow(idx, 'test_name', e.target.value)}
                              placeholder="اسم التحليل (مثل CBC, Creatinine)"
                              className="w-full bg-transparent border-0 text-xs text-white placeholder-slate-600 focus:outline-none"
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <input
                              type="text"
                              value={t.result_value}
                              onChange={(e) => updateLabTestRow(idx, 'result_value', e.target.value)}
                              placeholder="النتيجة"
                              className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-white font-mono text-center"
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <input
                              type="text"
                              value={t.reference_range}
                              onChange={(e) => updateLabTestRow(idx, 'reference_range', e.target.value)}
                              placeholder="المعدل الطبيعي"
                              className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-400 font-mono text-center"
                            />
                          </div>
                          <div className="sm:col-span-1">
                            <input
                              type="text"
                              value={t.unit}
                              onChange={(e) => updateLabTestRow(idx, 'unit', e.target.value)}
                              placeholder="الوحدة"
                              className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-400 text-center"
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <select
                              value={t.status || 'normal'}
                              onChange={(e) => updateLabTestRow(idx, 'status', e.target.value)}
                              className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-white"
                            >
                              <option value="normal">طبيعي</option>
                              <option value="high">مرتفع ▲</option>
                              <option value="low">منخفض ▼</option>
                            </select>
                          </div>
                          <div className="sm:col-span-1 flex justify-center">
                            <button
                              type="button"
                              onClick={() => removeLabTestRow(idx)}
                              className="text-slate-500 hover:text-red-400 p-1"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Procedures & Recommendations */}
                  <div className="bg-[#141722] p-4 rounded-2xl border border-gold-500/20 space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">
                        الإجراءات التمريضية المنفذة (مفصولة بفاصلة ,)
                      </label>
                      <input
                        type="text"
                        value={proceduresText}
                        onChange={(e) => setProceduresText(e.target.value)}
                        className="w-full bg-[#0d0f15] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">
                        توصيات الأخصائي والمتابعة القادمة
                      </label>
                      <textarea
                        rows={2}
                        value={newReportRecommendations}
                        onChange={(e) => setNewReportRecommendations(e.target.value)}
                        placeholder="إرشادات لأهل المريض وموعد الزيارة التالية..."
                        className="w-full bg-[#0d0f15] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white"
                      />
                    </div>
                  </div>

                  {/* Save Button */}
                  <div className="pt-2 flex items-center gap-3">
                    <button
                      type="submit"
                      disabled={loading}
                      className="gold-button px-8 py-3 rounded-xl text-sm font-bold flex items-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      <Save className="w-4 h-4" />
                      <span>{loading ? 'جاري الحفظ...' : 'حفظ ونشر التقرير الطبي'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('reports')}
                      className="px-5 py-3 rounded-xl border border-slate-800 text-slate-400 hover:text-white text-xs font-bold"
                    >
                      إلغاء
                    </button>
                  </div>

                </form>

              </div>
            )}

            {/* Tab 4: Supabase Connection & Schema */}
            {activeTab === 'supabase' && (
              <div className="p-4 sm:p-6 space-y-6 flex-1 max-w-4xl mx-auto w-full">
                
                <div className="bg-[#141722] border border-gold-500/30 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center">
                        <Database className="w-5 h-5 text-gold-400" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-white">حالة الاتصال بقاعدة بيانات Supabase</h4>
                        <p className="text-xs text-slate-400">
                          {isSupabaseConfigured
                            ? 'المشروع متصل بقاعدة بيانات سوبا بيز السحابية بنجاح.'
                            : 'المشروع يعمل حالياً بنظام التخزين المحلي التلقائي، وجاهز للربط مع سوبا بيز.'}
                        </p>
                      </div>
                    </div>

                    <div className="text-xs font-bold">
                      {isSupabaseConfigured ? (
                        <span className="text-emerald-400 border border-emerald-500/40 bg-emerald-950/80 px-3 py-1 rounded-full">
                          متصل بالإنترنت
                        </span>
                      ) : (
                        <span className="text-amber-400 border border-amber-500/40 bg-amber-950/80 px-3 py-1 rounded-full">
                          تخزين محلي جاهز
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="text-xs text-slate-300 leading-relaxed bg-[#0c0e14] p-4 rounded-xl border border-slate-800 space-y-2">
                    <p className="font-bold text-gold-300">خطوات ربط المشروع بـ Supabase في دقيقتين:</p>
                    <ol className="list-decimal list-inside space-y-1 text-slate-400">
                      <li>افتح لوحة تحكم مشروعك في <a href="https://supabase.com" target="_blank" rel="noreferrer" className="text-gold-400 underline">Supabase.com</a>.</li>
                      <li>انتقل إلى <strong>SQL Editor</strong> وألصق الكود الموجود بالأسفل واضغط <strong>Run</strong> لإنشاء الجداول.</li>
                      <li>انتقل إلى <strong>Project Settings -&gt; API</strong> وانسخ الـ <strong>Project URL</strong> و <strong>anon key</strong>.</li>
                      <li>قم بإنشاء ملف <code className="text-gold-300 bg-black/60 px-1.5 py-0.5 rounded">.env</code> في المشروع وأضف المتغيرات التالية:</li>
                    </ol>
                    <div className="bg-black/80 p-3 rounded-lg font-mono text-[11px] text-emerald-400" dir="ltr">
                      VITE_SUPABASE_URL=https://your-project-ref.supabase.co<br />
                      VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
                    </div>
                  </div>
                </div>

                {/* SQL Schema Copy Box */}
                <div className="bg-[#141722] border border-gold-500/30 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white">كود SQL لإنشاء جداول مركز سند في سوبا بيز:</h4>
                      <p className="text-[11px] text-slate-400">
                        يشمل جدول طلبات التمريض (service_requests) وجدول التقارير الطبية (medical_reports) مع سياسات الأمان (RLS).
                      </p>
                    </div>
                    <button
                      onClick={handleCopySql}
                      className="gold-button px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      {copiedSql ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>تم النسخ بنجاح!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>نسخ كود SQL</span>
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="bg-[#0c0e14] border border-slate-800 rounded-xl p-4 text-[11px] text-slate-300 font-mono overflow-x-auto max-h-72 text-left" dir="ltr">
                    {SUPABASE_SQL_SCHEMA}
                  </pre>
                </div>

              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
};

