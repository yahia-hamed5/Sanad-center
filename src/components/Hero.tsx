import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Shield, Phone, MessageSquare, Clock, CheckCircle2, FileSearch, ArrowLeft, HeartPulse } from 'lucide-react';
import { CENTER_INFO } from '../data/mockData';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenPatientPortal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onOpenPatientPortal }) => {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        clearProps: 'transform,opacity',
      }).from(
        '.hero-card',
        {
          y: 32,
          scale: 0.96,
          opacity: 0,
          duration: 0.85,
          clearProps: 'transform,opacity',
        },
        '-=0.5'
      );

      // Gentle continuous float on the emblem shield
      gsap.to('.hero-emblem-float', {
        y: -7,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Soft ambient breathing glow on background orbs
      gsap.to('.hero-orb', {
        scale: 1.12,
        opacity: 0.85,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 1.2,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative overflow-hidden pt-8 pb-16 md:pt-16 md:pb-24 bg-gradient-to-b from-[#0a0b0e] via-[#0f1117] to-[#08090c]">
      {/* Decorative Golden Background Glows */}
      <div className="hero-orb absolute top-1/4 right-1/2 translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="hero-orb absolute bottom-10 left-10 w-72 h-72 bg-gold-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Right Column: Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-right">
            
            {/* Top Badge */}
            <div className="hero-stagger inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-gold-500/15 via-gold-500/10 to-transparent border border-gold-500/40 text-gold-300 text-xs sm:text-sm font-semibold shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-gold-400 animate-ping" />
              <span>نقدم خدمات التمريض على مدار 24 ساعة في منزلك</span>
            </div>

            {/* Main Headline */}
            <div className="hero-stagger space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
                مـركـز <span className="gold-text-gradient">سـنـد</span>
                <span className="block text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-200 mt-2">
                  لخدمات التمريض والعناية الحرجة
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-gold-300/90 font-medium italic">
                "{CENTER_INFO.slogan}"
              </p>
            </div>

            {/* Description */}
            <p className="hero-stagger text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed mx-auto lg:mx-0">
              رعاية تمريضية منزلية متكاملة بإشراف نخبة متخصصة في تمريض الطوارئ والحالات الحرجة. نقدم خدمات العناية المركزة، متابعة أجهزة التنفس، غيار الجروح المعقدة وقرح الفراش، سحب التحاليل، وتركيب القساطر والمحاليل بأعلى معايير التعقيم الطبي وأحدث التجهيزات.
            </p>

            {/* Founder Card Highlight */}
            <div className="hero-stagger bg-[#12151d]/90 border border-gold-500/30 rounded-2xl p-4 sm:p-5 shadow-xl backdrop-blur-md">
              <div className="text-xs font-bold text-gold-400 mb-3 flex items-center justify-center lg:justify-start gap-2">
                <HeartPulse className="w-4 h-4 text-gold-400" />
                <span>إشراف طبي وتمريضي مباشر:</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#181c26] border border-gold-500/20 text-right flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <div className="font-bold text-white text-base">أ/ محمود فائق أحمد</div>
                  <div className="text-xs text-gold-300/90 font-medium mt-0.5">أخصائي تمريض طوارئ وعناية حرجة</div>
                </div>
                <span className="inline-flex self-start sm:self-center text-[11px] font-bold px-3 py-1 rounded-full bg-gold-500/15 text-gold-300 border border-gold-500/30">
                  إشراف مباشر 24 ساعة
                </span>
              </div>
            </div>

            {/* Quick Action CTAs */}
            <div className="hero-stagger flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <button
                onClick={onOpenBooking}
                className="w-full sm:w-auto gold-button px-7 py-3.5 rounded-xl text-sm font-bold shadow-gold-glow-lg flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <Shield className="w-5 h-5 text-black" />
                <span>طلب خدمة تمريض عاجلة</span>
                <ArrowLeft className="w-4 h-4 text-black" />
              </button>

              <button
                onClick={onOpenPatientPortal}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl text-sm font-bold border border-gold-500/50 bg-[#151821] text-gold-300 hover:bg-gold-500/15 hover:text-white transition-all flex items-center justify-center gap-2"
              >
                <FileSearch className="w-4 h-4 text-gold-400" />
                <span>استعلام عن التقارير والتحاليل</span>
              </button>

              <a
                href={CENTER_INFO.whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-5 py-3.5 rounded-xl text-sm font-bold border border-emerald-500/40 bg-emerald-950/30 text-emerald-300 hover:bg-emerald-900/40 hover:text-white transition-all flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>واتساب 24h</span>
              </a>
            </div>

            {/* Emergency Hotline Strip */}
            <div className="hero-stagger p-3.5 rounded-xl bg-gradient-to-r from-gold-500/10 via-[#181b24] to-gold-500/10 border border-gold-500/30 flex flex-wrap items-center justify-center lg:justify-between gap-3 text-xs sm:text-sm">
              <span className="font-bold text-white flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-gold-400" />
                خط الاستعلام والطوارئ المباشر:
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={`tel:${CENTER_INFO.primaryPhone}`}
                  className="font-bold text-gold-300 hover:text-white bg-black/40 px-3 py-1 rounded-lg border border-gold-500/30 flex items-center gap-1.5"
                  dir="ltr"
                >
                  <Phone className="w-3.5 h-3.5 text-gold-400" />
                  {CENTER_INFO.primaryPhone}
                </a>
              </div>
            </div>

          </div>

          {/* Left Column: Card & Emblem Visual Presentation */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="hero-card relative w-full max-w-md">
              
              {/* Outer Card Luxury Frame */}
              <div className="relative rounded-3xl bg-gradient-to-br from-[#1b1f29] via-[#0f1116] to-[#0a0b0e] p-1 shadow-2xl border-2 border-gold-500/40 shadow-black">
                
                {/* Inner Card Background */}
                <div className="rounded-[22px] bg-[#0c0e12] p-6 sm:p-7 space-y-6 relative overflow-hidden">
                  
                  {/* Subtle Grid Pattern Overlay */}
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#c6a85c_1px,transparent_1px)] [background-size:16px_16px]" />

                  {/* Shield Emblem & English Name */}
                  <div className="text-center relative z-10 space-y-3">
                    <div className="hero-emblem-float w-28 h-28 mx-auto flex items-center justify-center p-2 rounded-2xl bg-[#141720] border-2 border-gold-500/50 shadow-gold-glow">
                      <img
                        src="/sanad-icon.svg"
                        alt="شعار مركز سند"
                        className="w-full h-full object-contain filter drop-shadow-md"
                      />
                    </div>
                    <div>
                      <div className="text-xl font-black text-white tracking-wide">
                        SANAD CENTER
                      </div>
                      <div className="text-[11px] text-gold-400 font-bold uppercase tracking-widest">
                        FOR NURSING SERVICES
                      </div>
                    </div>
                  </div>

                  {/* Gold Divider */}
                  <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-gold-500/60 to-transparent" />

                  {/* Highlights List */}
                  <div className="space-y-2.5 text-xs sm:text-sm text-slate-300 relative z-10">
                    <div className="flex items-center gap-2.5 bg-[#141721] p-2.5 rounded-xl border border-gold-500/20">
                      <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0" />
                      <span>تمريض متخصص على أعلى درجات التأهيل والكفاءة</span>
                    </div>
                    <div className="flex items-center gap-2.5 bg-[#141721] p-2.5 rounded-xl border border-gold-500/20">
                      <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0" />
                      <span>تعقيم كامل 100% وأحدث غيارات الجروح العالمية</span>
                    </div>
                    <div className="flex items-center gap-2.5 bg-[#141721] p-2.5 rounded-xl border border-gold-500/20">
                      <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0" />
                      <span>سحب تحاليل طبية واستلام النتائج من الموقع فوراً</span>
                    </div>
                    <div className="flex items-center gap-2.5 bg-[#141721] p-2.5 rounded-xl border border-gold-500/20">
                      <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0" />
                      <span>متابعة دقيقة وتقارير طبية دورية لطبيبك المعالج</span>
                    </div>
                  </div>

                  {/* Card Bottom Strip */}
                  <div className="pt-2 text-center text-xs text-gold-300/80 font-medium border-t border-gold-500/20">
                    نغطي جميع مناطق القاهرة الكبرى والجيزة مع وصول سريع
                  </div>

                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

