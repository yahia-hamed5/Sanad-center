import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Activity, 
  HeartHandshake, 
  ShieldAlert, 
  Syringe, 
  Layers, 
  FileCheck2, 
  Stethoscope, 
  Flame, 
  Check, 
  ArrowLeft,
  Clock,
  Sparkles
} from 'lucide-react';
import { NURSING_SERVICES } from '../data/mockData';
import { NursingService, ServiceCategory } from '../types';

interface ServicesSectionProps {
  onSelectService: (service: NursingService) => void;
}

gsap.registerPlugin(ScrollTrigger);

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.services-header', {
        y: 28,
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

      gsap.from('.service-card', {
        y: 34,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 85%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Gentle re-entrance when switching category filters
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.service-card', {
        y: 18,
        opacity: 0,
        duration: 0.45,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, gridRef);

    return () => ctx.revert();
  }, [activeCategory]);

  const categories: { key: ServiceCategory; label: string }[] = [
    { key: 'all', label: 'جميع الخدمات' },
    { key: 'icu', label: 'العناية المركزة والطوارئ' },
    { key: 'elderly', label: 'رعاية كبار السن' },
    { key: 'wounds', label: 'غيار الجروح وقرح الفراش' },
    { key: 'labs', label: 'التحاليل المنزلية' },
    { key: 'injections', label: 'المحاليل والكانيولا' },
    { key: 'catheters', label: 'القساطر والرايل' },
  ];

  const filteredServices = activeCategory === 'all'
    ? NURSING_SERVICES
    : NURSING_SERVICES.filter(s => s.category === activeCategory);

  const renderIcon = (name: string) => {
    const props = { className: 'w-6 h-6 text-gold-400' };
    switch (name) {
      case 'Activity': return <Activity {...props} />;
      case 'HeartHandshake': return <HeartHandshake {...props} />;
      case 'ShieldAlert': return <ShieldAlert {...props} />;
      case 'Syringe': return <Syringe {...props} />;
      case 'Layers': return <Layers {...props} />;
      case 'FileCheck2': return <FileCheck2 {...props} />;
      case 'Stethoscope': return <Stethoscope {...props} />;
      case 'Flame': return <Flame {...props} />;
      default: return <Activity {...props} />;
    }
  };

  return (
    <section ref={sectionRef} id="services" className="py-20 bg-[#08090c] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="services-header text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>خدماتنا التمريضية المتخصصة</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            رعاية طبية تضاهي <span className="gold-text-gradient">أكبر المستشفيات</span> في راحة منزلك
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            يقدم مركز سند خدمات تمريضية منزلية فائقة الدقة بواسطة نخبة من أخصائيي العناية المركزة والطوارئ مع التزام صارم ببروتوكولات مكافحة العدوى والتعقيم.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-12">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeCategory === cat.key
                  ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-black shadow-gold-glow'
                  : 'bg-[#12141c] text-slate-300 hover:text-white hover:bg-[#1a1d27] border border-gold-500/20'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="service-card group relative rounded-2xl bg-gradient-to-b from-[#13161f] to-[#0c0e14] border border-gold-500/25 p-6 hover:border-gold-400/60 transition-all duration-300 hover:-translate-y-1.5 shadow-xl flex flex-col justify-between"
            >
              {/* Popular Badge */}
              {service.isPopular && (
                <div className="absolute -top-3 left-6 bg-gradient-to-r from-gold-500 to-gold-600 text-black text-[11px] font-black px-3 py-0.5 rounded-full shadow-sm">
                  الأكثر طلباً
                </div>
              )}

              <div className="space-y-4">
                {/* Header Icon + Title */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#1a1e29] border border-gold-500/40 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform shadow-sm">
                    {renderIcon(service.iconName)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-gold-300 transition-colors">
                      {service.title}
                    </h3>
                    {service.duration && (
                      <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 mt-0.5">
                        <Clock className="w-3 h-3 text-gold-400" />
                        {service.duration}
                      </span>
                    )}
                  </div>
                </div>

                {/* Short Description */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {service.shortDesc}
                </p>

                {/* Features List */}
                <div className="space-y-2 pt-2 border-t border-slate-800/80">
                  {service.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-400">
                      <Check className="w-3.5 h-3.5 text-gold-400 mt-0.5 flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom CTA Button */}
              <div className="pt-6 mt-4 border-t border-slate-800">
                <button
                  onClick={() => onSelectService(service)}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-bold border border-gold-500/40 bg-gold-500/10 text-gold-300 hover:bg-gold-500 hover:text-black transition-all flex items-center justify-center gap-2 group/btn cursor-pointer"
                >
                  <span>طلب هذه الخدمة</span>
                  <ArrowLeft className="w-3.5 h-3.5 group-hover/btn:-translate-x-1 transition-transform" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

