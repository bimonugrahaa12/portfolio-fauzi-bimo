import { Quote, Star } from 'lucide-react';
import { INITIAL_TESTIMONIALS } from '../lib/supabase';

export const Testimonials = () => {
  return (
    <section className="py-20 bg-[#07080C] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full">
            Testimoni & Rekognisi
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Apresiasi Pelayanan & Komunitas
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm">
            Suara dari para pelaku UMKM, mitra investasi, dan rekan komunitas di Jakarta Selatan.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INITIAL_TESTIMONIALS.map((item) => (
            <div 
              key={item.id}
              className="glass-panel p-6 rounded-3xl border border-white/5 flex flex-col justify-between glass-panel-hover"
            >
              <div className="space-y-4">
                {/* Rating Stars & Quote Icon */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-slate-600" />
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic">
                  "{item.message}"
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-white/5 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white">{item.name}</h4>
                  <p className="text-[10px] text-slate-400">{item.roleOrBusiness}</p>
                </div>
                <span className="text-[10px] text-slate-500">{item.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
