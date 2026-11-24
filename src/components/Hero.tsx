import React from 'react';
import { ArrowDown, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onOpenBooking: (type?: 'consultation' | 'basketball') => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section id="home" className="relative min-h-[92dvh] flex flex-col justify-between pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Subtle ambient light gradient in background */}
      <div className="absolute top-20 right-10 w-[500px] h-[500px] bg-gradient-to-b from-neutral-200/40 via-neutral-100/20 to-transparent blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-stone-200/30 to-transparent blur-[100px] pointer-events-none rounded-full" />

      {/* Main Grid: Left Typography & Counters | Right Portrait Cutout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center flex-grow">
        
        {/* Left Column: Counters & Huge "Hello" Headline */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-8 z-10">
          
          {/* Top Metric Counters (Exact Dribbble layout) */}
          <div className="flex items-center gap-12 sm:gap-16 pt-2">
            <div>
              <div className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 font-display">
                +200
              </div>
              <div className="text-[11px] sm:text-xs text-neutral-500 font-medium tracking-wide mt-1">
                Happy Clients & Mitra
              </div>
            </div>

            <div>
              <div className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 font-display">
                +50
              </div>
              <div className="text-[11px] sm:text-xs text-neutral-500 font-medium tracking-wide mt-1">
                Inisiatif & Layanan Digital
              </div>
            </div>
          </div>

          {/* Huge Editorial Headline: "Hello" */}
          <div className="space-y-4">
            <h1 className="text-7xl sm:text-8xl md:text-9xl lg:text-[130px] font-normal tracking-tight text-neutral-900 leading-none select-none font-display">
              Hello
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl text-neutral-600 font-normal leading-relaxed max-w-xl">
              — I'm <span className="font-semibold text-neutral-900">Fauzi Bimo Nugroho</span>, ASN di DPMPTSP Provinsi DKI Jakarta (UP PMPTSP Kelurahan Bintaro, Jakarta Selatan) & Founder of <span className="text-neutral-900 font-medium">Basket Rabu Bahagia</span>.
            </p>
          </div>

          {/* Quick Badges & Actions */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenBooking('consultation')}
              className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#111111] text-white hover:bg-neutral-800 transition-all text-xs sm:text-sm font-medium shadow-md shadow-black/10 active:scale-[0.98]"
            >
              <span>Konsultasi Perizinan Online</span>
              <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-4 h-4 text-white" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => onOpenBooking('basketball')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-neutral-300/80 text-neutral-800 hover:bg-neutral-50 hover:border-neutral-400 transition-all text-xs sm:text-sm font-medium shadow-xs"
            >
              <span>Join Basket Rabu Bahagia</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </button>
          </div>
        </div>

        {/* Right Column: Monochrome Portrait Cutout (matches Dribbble mockup) */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end z-10">
          <div className="relative w-full max-w-[380px] sm:max-w-[430px] lg:max-w-none">
            
            {/* Ambient card frame with soft off-white backdrop */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-neutral-200/50 via-neutral-100/40 to-transparent p-2 border border-black/[0.04]">
              
              {/* Image Container */}
              <div className="relative rounded-[22px] overflow-hidden bg-neutral-200 aspect-[4/5] flex items-end justify-center shadow-inner">
                {/* Monochrome stylized portrait replicating the stylish glasses professional in the Dribbble shot */}
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800"
                  alt="Fauzi Bimo Nugroho"
                  className="w-full h-full object-cover object-top grayscale contrast-110 brightness-95"
                  loading="eager"
                  onError={(e) => {
                    // Fallback to high-quality SVG graphic if network issue
                    e.currentTarget.style.display = 'none';
                  }}
                />

                {/* Subtle soft gradient fade at bottom to blend smoothly */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

                {/* Floating micro-badge inside image */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md rounded-2xl p-3 border border-white/40 shadow-lg flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-neutral-900">UP PMPTSP Kel. Bintaro</div>
                    <div className="text-[10px] text-neutral-500">Jakarta Selatan, DKI Jakarta</div>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle decorative dot/element */}
            <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-400 text-xs">
              ✦
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator (Exact Dribbble element) */}
      <div className="pt-10 flex items-center justify-between border-t border-black/[0.06] mt-12 text-xs text-neutral-500 font-medium">
        <a
          href="#about"
          className="inline-flex items-center gap-2 hover:text-neutral-900 transition-colors group"
        >
          <span>Scroll Down</span>
          <span className="w-5 h-5 rounded-full border border-neutral-300 flex items-center justify-center group-hover:border-neutral-900 transition-colors">
            <ArrowDown className="w-3 h-3 text-neutral-600 group-hover:text-neutral-900" />
          </span>
        </a>

        <div className="hidden sm:flex items-center gap-6 text-[11px] text-neutral-400">
          <span>Pelayanan Perizinan Terpadu</span>
          <span>•</span>
          <span>Fasilitasi Investasi</span>
          <span>•</span>
          <span>The Forum Sports Hub</span>
        </div>
      </div>
    </section>
  );
};
