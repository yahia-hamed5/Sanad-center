import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, Clock, Award, HeartHandshake, Sparkles, Stethoscope } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const WhyUs: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.why-header', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.why-card', {
        y: 30,
        scale: 0.97,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.why-grid',
          start: 'top 85%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);
  const points = [
    {
      icon: <Clock className="w-6 h-6 text-gold-400" />,
      title: 'خدمة وتواجد على مدار 24 ساعة',
      desc: 'فريق طوارئ جاهز للتحرك في أي وقت ليلاً ونهاراً للتعامل مع الحالات الحرجة والطارئة فور الاتصال.'
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-gold-400" />,
      title: 'أعلى معايير التعقيم ومكافحة العدوى',
      desc: 'استخدام مستلزمات طبية معقمة ذات استخدام واحد فقط (Single Use) مع اتباع أحدث بروتوكولات العزل الطبي العالمية.'
    },
    {
      icon: <Award className="w-6 h-6 text-gold-400" />,
      title: 'تمريض مرخص من أخصائيي العناية المركزة',
      desc: 'كوادر مؤهلة تحمل شهادات متقدمة في الإنعاش القلبي الرئوي والرعاية الحرجة، بعيداً عن الهواة أو غير المتخصصين.'
    },
    {
      icon: <Stethoscope className="w-6 h-6 text-gold-400" />,
      title: 'أجهزة طبية متطورة في منزلك',
      desc: 'نوفر أجهزة مراقبة المؤشرات الحيوية (Monitor)، أجهزة الأكسجين والشفط، ومضخات المحاليل الدقيقة في المنزل.'
    },
    {
      icon: <Sparkles className="w-6 h-6 text-gold-400" />,
      title: 'تقارير طبية وتحاليل فورية معتمدة',
      desc: 'تسجيل كل علامة حيوية وإجراء تمريضي في تقرير رسمي متاح للمريض وأسرته وللطبيب المعالج عبر الموقع مباشرة.'
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-gold-400" />,
      title: 'تعامل إنساني راقٍ ودعم نفسي للمريض',
      desc: 'نهتم بالراحة النفسية للمريض وأسرته ونقدم الرعاية بكل رفق وأمانة واحتواء إنساني.'
    }
  ];

  return (
    <section ref={sectionRef} id="why-us" className="py-20 bg-[#0a0c10] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="why-header text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>لماذا يختارنا المرضى؟</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            معايير الجودة والأمان في <span className="gold-text-gradient">مركز سند</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            صحتك وسلامة أسرتك أمانة لا نتهاون فيها. إليك ما يميز خدماتنا التمريضية المنزلية.
          </p>
        </div>

        <div className="why-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {points.map((pt, idx) => (
            <div
              key={idx}
              className="why-card p-6 rounded-2xl bg-[#12151e] border border-gold-500/20 hover:border-gold-500/50 transition-all duration-300 hover:-translate-y-1 space-y-3 shadow-lg"
            >
              <div className="w-12 h-12 rounded-xl bg-[#1a1e2a] border border-gold-500/40 flex items-center justify-center">
                {pt.icon}
              </div>
              <h3 className="text-lg font-bold text-white">{pt.title}</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{pt.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

