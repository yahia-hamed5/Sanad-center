import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, MessageSquare, Clock, ArrowUp } from 'lucide-react';
import { CENTER_INFO } from '../data/mockData';

gsap.registerPlugin(ScrollTrigger);

interface ContactFooterProps {
  onOpenBooking: () => void;
  onOpenPatientPortal: () => void;
  onOpenAdmin: () => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({
  onOpenBooking,
  onOpenPatientPortal,
  onOpenAdmin,
}) => {
  const footerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.footer-col', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 90%',
          once: true,
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Floating Emergency Action Bar on Mobile */}
      <div className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-[#0d0f15]/95 backdrop-blur-md border-t border-gold-500/30 p-2.5 flex items-center justify-between gap-2 shadow-2xl">
        <a
          href={`tel:${CENTER_INFO.primaryPhone}`}
          className="flex-1 py-2.5 px-3 rounded-xl bg-gold-500 text-black font-black text-xs flex items-center justify-center gap-1.5 shadow-gold-glow"
        >
          <Phone className="w-4 h-4" />
          <span>اتصال طوارئ</span>
        </a>

        <a
          href={CENTER_INFO.whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md"
        >
          <MessageSquare className="w-4 h-4" />
          <span>واتساب 24h</span>
        </a>

        <button
          onClick={onOpenPatientPortal}
          className="py-2.5 px-3 rounded-xl bg-[#181c26] text-gold-300 border border-gold-500/40 text-xs font-bold"
        >
          التحاليل
        </button>
      </div>

      {/* Main Footer */}
      <footer ref={footerRef} id="contact" className="bg-[#060709] border-t-2 border-gold-500/30 pt-16 pb-24 sm:pb-12 text-slate-400 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
            
            {/* Col 1: About Brand */}
            <div className="footer-col space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#141720] border border-gold-500/50 p-1.5 flex items-center justify-center">
                  <img src="/sanad-icon.svg" alt="مركز سند" className="w-full h-full object-contain" />
                </div>
                <div>
                  <span className="text-xl font-black text-white">مركز سند</span>
                  <p className="text-[11px] text-gold-400 font-bold uppercase">
                    SANAD CENTER FOR NURSING
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                مركز متخصص في تقديم خدمات التمريض المنزلي المتقدم والعناية المركزة بإشراف أخصائي تمريض الطوارئ والحالات الحرجة أ/ محمود فائق أحمد.
              </p>

              <div className="text-xs text-gold-300 font-bold italic">
                "{CENTER_INFO.slogan}"
              </div>
            </div>

            {/* Col 2: Quick Links */}
            <div className="footer-col space-y-3">
              <h4 className="text-sm font-bold text-white border-b border-gold-500/20 pb-2">
                روابط سريعة
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <a href="#services" className="hover:text-gold-400 transition-colors">
                    جميع الخدمات التمريضية
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-gold-400 transition-colors">
                    الإشراف الطبي وفريق العمل
                  </a>
                </li>
                <li>
                  <button onClick={onOpenBooking} className="hover:text-gold-400 transition-colors text-right cursor-pointer">
                    طلب حجز خدمة تمريض
                  </button>
                </li>
                <li>
                  <button onClick={onOpenPatientPortal} className="hover:text-gold-400 transition-colors text-right cursor-pointer">
                    الاستعلام عن نتائج التحاليل والتقارير
                  </button>
                </li>
                <li>
                  <button onClick={onOpenAdmin} className="text-slate-500 hover:text-gold-400 transition-colors text-right cursor-pointer">
                    لوحة تحكم الإدارة
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 3: Coverage Areas */}
            <div className="footer-col space-y-3">
              <h4 className="text-sm font-bold text-white border-b border-gold-500/20 pb-2">
                نطاق التغطية والوصول
              </h4>
              <p className="text-xs leading-relaxed text-slate-400">
                نصلك في أسرع وقت في جميع أنحاء:
              </p>
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                {['الجيزة', 'الهرم', 'فيصل', 'الدقي', 'المهندسين', 'مدينة نصر', 'مصر الجديدة', 'المعادي', 'التجمع', 'أكتوبر', 'الشيخ زايد', 'شبرا'].map((area, i) => (
                  <span key={i} className="bg-[#12151e] border border-slate-800 text-slate-300 px-2 py-0.5 rounded">
                    {area}
                  </span>
                ))}
              </div>
              <div className="pt-2 text-xs text-gold-400 flex items-center gap-1.5 font-bold">
                <Clock className="w-3.5 h-3.5" />
                <span>نعمل على مدار 24 ساعة طوال الأسبوع</span>
              </div>
            </div>

            {/* Col 4: Contact Hotlines */}
            <div className="footer-col space-y-3">
              <h4 className="text-sm font-bold text-white border-b border-gold-500/20 pb-2">
                خطوط الاستعلام والطوارئ
              </h4>
              <div className="space-y-2 text-xs">
                <a
                  href={`tel:${CENTER_INFO.primaryPhone}`}
                  className="flex items-center gap-2 bg-[#12151e] border border-gold-500/30 p-2.5 rounded-xl text-white hover:text-gold-300 transition-colors"
                >
                  <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                  <div>
                    <span className="block text-[10px] text-slate-400">الخط الرئيسي:</span>
                    <span className="font-bold font-mono text-sm" dir="ltr">{CENTER_INFO.primaryPhone}</span>
                  </div>
                </a>

                <a
                  href={CENTER_INFO.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 bg-emerald-950/60 border border-emerald-800/60 p-2.5 rounded-xl text-emerald-300 hover:text-white transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <div>
                    <span className="block text-[10px] text-emerald-400/80">واتساب 24 ساعة:</span>
                    <span className="font-bold font-mono text-sm" dir="ltr">{CENTER_INFO.whatsapp}</span>
                  </div>
                </a>
              </div>
            </div>

          </div>

          {/* Bottom Copyright & Back to Top */}
          <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <div>
              جميع الحقوق محفوظة © {new Date().getFullYear()} لـ <span className="text-gold-400 font-bold">مركز سند لخدمات التمريض</span> - إشراف أ/ محمود فائق أحمد.
            </div>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-slate-400 hover:text-gold-300 transition-colors"
            >
              <span>العودة للأعلى</span>
              <ArrowUp className="w-3.5 h-3.5 text-gold-400" />
            </button>
          </div>

        </div>
      </footer>
    </>
  );
};

