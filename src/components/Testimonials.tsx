import React from 'react';
import { Star, Quote, Heart } from 'lucide-react';
import { TESTIMONIALS } from '../data/mockData';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-[#08090c] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-bold uppercase tracking-wider">
            <Heart className="w-3.5 h-3.5 text-gold-400" />
            <span>ثقة المرضى والعائلات</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            قصص وتجارب حقيقية مع <span className="gold-text-gradient">مركز سند</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            شهادات نعتز بها من أسر ومرضى رافقناهم في رحلة التعافي وتخفيف الألم.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#12151e] border border-gold-500/20 hover:border-gold-500/40 transition-all flex flex-col justify-between space-y-4 shadow-lg"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-gold-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold-400" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-gold-500/30" />
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800">
                <div className="font-bold text-white text-sm">{t.name}</div>
                <div className="text-[11px] text-gold-400">{t.relation}</div>
                <div className="text-[10px] text-slate-500 mt-0.5 font-medium">{t.service}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

