import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, GraduationCap, Phone, MessageSquare } from 'lucide-react';
import { CENTER_INFO } from '../data/mockData';

gsap.registerPlugin(ScrollTrigger);

export const TeamSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.team-header', {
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

      gsap.from('.team-card', {
        y: 34,
        scale: 0.96,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.team-grid',
          start: 'top 85%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="py-20 bg-gradient-to-b from-[#08090c] via-[#0f1118] to-[#08090c] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="team-header text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-bold uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>نخبة التمريض المتخصص</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            فريق العمل والإشراف الطبي في <span className="gold-text-gradient">مركز سند</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            يقود المركز نخبة من المتخصصين في تمريض الطوارئ والحالات الحرجة والعناية المركزة، تجمع بين الخبرة الأكاديمية والمهارة السريرية الفائقة.
          </p>
        </div>

        {/* Team Cards Grid */}
        <div className={`team-grid grid grid-cols-1 ${CENTER_INFO.team.length > 1 ? 'md:grid-cols-2 max-w-5xl' : 'max-w-2xl'} gap-8 mx-auto`}>
          {CENTER_INFO.team.map((member, idx) => (
            <div
              key={idx}
              className="team-card relative rounded-3xl bg-gradient-to-b from-[#141722] to-[#0c0e14] border-2 border-gold-500/30 p-6 sm:p-8 hover:border-gold-400 transition-all duration-300 shadow-xl group space-y-6"
            >
              {/* Member Top Bar */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1b1f2b] to-[#0d0f16] border-2 border-gold-500/50 flex items-center justify-center p-2.5 shadow-gold-glow group-hover:scale-105 transition-transform">
                    <img src="/sanad-icon.svg" alt={member.name} className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-gold-300 transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-gold-400 font-bold mt-0.5">
                      {member.role}
                    </p>
                  </div>
                </div>

                <span className="text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full bg-gold-500/15 text-gold-300 border border-gold-500/30">
                  {member.badge}
                </span>
              </div>

              {/* Degree / Academic Qualification */}
              <div className="bg-[#181b26] p-3.5 rounded-xl border border-slate-800 flex items-start gap-3">
                <Award className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-slate-300 leading-relaxed font-medium">
                  {member.degree}
                </span>
              </div>

              {/* Experience Description */}
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {member.experience}
              </p>

              {/* Contact Button */}
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-3">
                <a
                  href={`tel:${member.phone}`}
                  className="flex items-center gap-2 text-xs font-bold text-gold-300 hover:text-white"
                >
                  <Phone className="w-3.5 h-3.5 text-gold-400" />
                  <span dir="ltr">{member.phone}</span>
                </a>

                <a
                  href={`https://wa.me/20${member.phone.replace(/^0+/, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-1.5 rounded-lg bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-800/60 text-emerald-300 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                  <span>تواصل مباشر</span>
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

