import React, { useState } from 'react';
import { Phone, Shield, FileText, Lock, Menu, X, MessageSquare, Clock } from 'lucide-react';
import { CENTER_INFO } from '../data/mockData';

interface NavbarProps {
  onOpenBooking: () => void;
  onOpenPatientPortal: () => void;
  onOpenAdmin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenBooking,
  onOpenPatientPortal,
  onOpenAdmin,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0a0b0e]/95 backdrop-blur-md border-b border-gold-500/20 shadow-lg shadow-black/50">
      {/* Top Emergency Bar */}
      <div className="bg-gradient-to-r from-[#14161d] via-[#1f1910] to-[#14161d] border-b border-gold-500/20 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-slate-300">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-red-950/80 text-red-400 border border-red-700/50 px-2 py-0.5 rounded-full font-semibold animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
              طوارئ 24 ساعة
            </span>
            <span className="hidden sm:inline text-gold-300">
              {CENTER_INFO.slogan} • خدمات التمريض المنزلي والعناية الحرجة
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium">
            <a
              href={`tel:${CENTER_INFO.primaryPhone}`}
              className="flex items-center gap-1.5 text-gold-300 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-gold-400" />
              <span dir="ltr">{CENTER_INFO.primaryPhone}</span>
            </a>
            <span className="text-slate-600 hidden md:inline">|</span>
            <a
              href={`tel:${CENTER_INFO.secondaryPhone}`}
              className="hidden md:flex items-center gap-1.5 text-gold-300 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-gold-400" />
              <span dir="ltr">{CENTER_INFO.secondaryPhone}</span>
            </a>
            <span className="text-slate-600">|</span>
            <a
              href={CENTER_INFO.whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-bold"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>واتساب فوري</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-[#1a1e27] to-[#0a0b0e] border border-gold-500/40 p-1 shadow-gold-glow group-hover:border-gold-400 transition-all">
              <img
                src="/sanad-icon.svg"
                alt="مركز سند"
                className="w-full h-full object-contain filter drop-shadow"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black tracking-tight text-white group-hover:text-gold-300 transition-colors">
                  مـركـز سـنـد
                </span>
                <span className="text-[10px] bg-gold-500/15 text-gold-400 border border-gold-500/30 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                  24/7
                </span>
              </div>
              <p className="text-xs text-gold-400/90 font-medium">
                لـخـدمـات الـتـمـريـض والـرعـايـة الـمـنـزلـيـة
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300">
            <a href="#services" className="hover:text-gold-400 transition-colors">
              خدمات التمريض
            </a>
            <a href="#about" className="hover:text-gold-400 transition-colors">
              فريق العمل
            </a>
            <a href="#why-us" className="hover:text-gold-400 transition-colors">
              معايير التعقيم
            </a>
            <a href="#testimonials" className="hover:text-gold-400 transition-colors">
              آراء المرضى
            </a>
            <a href="#contact" className="hover:text-gold-400 transition-colors">
              اتصل بنا
            </a>
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Patient Portal / Lab Results */}
            <button
              onClick={onOpenPatientPortal}
              className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border border-gold-500/40 bg-gold-500/10 text-gold-300 hover:bg-gold-500/20 hover:text-white transition-all shadow-sm"
              title="استعلام عن نتائج التحاليل والتقارير الطبية"
            >
              <FileText className="w-4 h-4 text-gold-400" />
              <span>التقارير والتحاليل</span>
            </button>

            {/* Book Service Button */}
            <button
              onClick={onOpenBooking}
              className="gold-button px-5 py-2.5 rounded-lg text-xs font-bold shadow-gold-glow flex items-center gap-2 cursor-pointer"
            >
              <Shield className="w-4 h-4" />
              <span>طلب خدمة الآن</span>
            </button>

            {/* Admin Login Button */}
            <button
              onClick={onOpenAdmin}
              className="p-2 text-slate-400 hover:text-gold-400 hover:bg-[#1a1e28] rounded-lg border border-transparent hover:border-gold-500/30 transition-all"
              title="لوحة تحكم الإدارة"
            >
              <Lock className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={onOpenBooking}
              className="gold-button px-3 py-1.5 rounded-lg text-xs font-bold"
            >
              حجز
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-300 hover:text-gold-400 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#0e1015] border-b border-gold-500/20 px-4 pt-3 pb-6 space-y-3">
          <nav className="flex flex-col space-y-2 text-sm font-medium text-slate-200">
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-gold-500/10 hover:text-gold-400"
            >
              خدمات التمريض
            </a>
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-gold-500/10 hover:text-gold-400"
            >
              فريق العمل (محمود فائق وأحمد سامح)
            </a>
            <a
              href="#why-us"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-gold-500/10 hover:text-gold-400"
            >
              معايير التعقيم والجودة
            </a>
            <a
              href="#testimonials"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-gold-500/10 hover:text-gold-400"
            >
              آراء المرضى
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-gold-500/10 hover:text-gold-400"
            >
              اتصل بنا
            </a>
          </nav>

          <div className="pt-3 border-t border-slate-800 space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPatientPortal();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border border-gold-500/40 bg-gold-500/10 text-gold-300 text-sm font-semibold"
            >
              <FileText className="w-4 h-4" />
              <span>استعلام عن التقارير والتحاليل</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-slate-800/80 text-slate-300 hover:text-white text-xs font-medium"
            >
              <Lock className="w-3.5 h-3.5 text-gold-400" />
              <span>لوحة الإدارة (محمود فائق)</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

