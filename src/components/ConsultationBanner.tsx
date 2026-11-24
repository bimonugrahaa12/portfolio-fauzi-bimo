import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';

interface ConsultationBannerProps {
  onOpenBooking: () => void;
}

export const ConsultationBanner: React.FC<ConsultationBannerProps> = ({ onOpenBooking }) => {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Dark container matching Dribbble shot dark banner */}
      <div className="relative rounded-[32px] overflow-hidden bg-[#111215] text-white p-8 sm:p-12 lg:p-16 border border-white/10 shadow-2xl">
        
        {/* Subtle background ambient graphic */}
        <div className="absolute top-0 right-0 w-[500px] h-[350px] bg-gradient-to-bl from-white/10 via-neutral-800/20 to-transparent blur-3xl pointer-events-none" />
        
        {/* Subtle background sports/car/speed lines inspired overlay */}
        <div 
          className="absolute inset-0 opacity-15 mix-blend-overlay pointer-events-none bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200')"
          }}
        />

        <div className="relative z-10 max-w-2xl space-y-6">
          {/* Eyebrow Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-medium text-neutral-300">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Layanan Terpadu Tanpa Pungutan Liar (Zero Pungli)</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-white leading-tight font-display">
            Exclusive Consultation Days: Get a Free Public Licensing & Investment Advice!
          </h2>

          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-light">
            Dapatkan pendampingan langsung dari aparatur DPMPTSP UP PMPTSP Kelurahan Bintaro untuk pengurusan Nomor Induk Berusaha (NIB OSS-RBA), izin operasional, hingga promosi investasi daerah Anda.
          </p>

          {/* Action Button */}
          <div className="pt-2">
            <button
              type="button"
              onClick={onOpenBooking}
              className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-3 rounded-full bg-white text-neutral-900 hover:bg-neutral-100 transition-all text-xs sm:text-sm font-semibold shadow-lg hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Jadwalkan Konsultasi Gratis</span>
              <span className="w-7 h-7 rounded-full bg-neutral-900 text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-4 h-4 text-white" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
