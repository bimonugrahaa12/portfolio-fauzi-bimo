import React from 'react';
import { ArrowUpRight, TrendingUp, ShieldCheck, HeartHandshake } from 'lucide-react';

interface AboutMeProps {
  onOpenBooking: (type?: 'consultation' | 'basketball') => void;
}

export const AboutMe: React.FC<AboutMeProps> = ({ onOpenBooking }) => {
  return (
    <section id="about" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-black/[0.06]">
      {/* Section Grid: Left Narrative + Arrow | Right Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left Column: Heading & Narrative */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <span className="text-xs font-semibold tracking-wider uppercase text-neutral-400">
              * About Me
            </span>
            <h2 className="text-4xl sm:text-5xl font-normal tracking-tight text-neutral-900 font-display">
              About Me
            </h2>
          </div>

          <p className="text-base text-neutral-600 leading-relaxed">
            Sebagai Aparatur Sipil Negara (ASN) di Dinas Penanaman Modal dan Pelayanan Terpadu Satu Pintu (DPMPTSP) Provinsi DKI Jakarta yang bertugas di <strong>UP PMPTSP Kelurahan Bintaro</strong>, saya berkomitmen menghadirkan layanan publik yang cepat, transparan, dan bebas hambatan bagi masyarakat dan pelaku usaha di wilayah Jakarta Selatan.
          </p>

          <p className="text-sm text-neutral-500 leading-relaxed">
            Di luar tugas kedinasan, saya menginisiasi dan memimpin komunitas olahraga <strong>Basket Rabu Bahagia</strong> di The Forum Sports Hub Bintaro, sebuah ruang silaturahmi, sportivitas, dan sinergi wirausaha lokal.
          </p>

          {/* Curved Hand-Drawn Arrow Indicator pointing towards the bento cards */}
          <div className="hidden lg:flex items-center gap-4 pt-6 text-neutral-400">
            <svg
              className="w-24 h-12 text-neutral-300"
              viewBox="0 0 100 50"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="4 4"
            >
              <path d="M10,10 Q50,45 85,25" />
              <polyline points="75,20 85,25 80,35" strokeDasharray="none" />
            </svg>
            <span className="text-xs font-medium italic text-neutral-400">
              Dedikasi & rekam jejak nyata
            </span>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => onOpenBooking('consultation')}
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-neutral-900 text-white hover:bg-neutral-800 transition-all text-xs font-medium"
            >
              <span>Konsultasi Langsung Bersama Bimo</span>
              <ArrowUpRight className="w-4 h-4 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Right Column: Bento Cards (Exact layout from Dribbble mockup) */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
          
          {/* Card 1: 120% Client Satisfaction & Efficiency Metric */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-black/[0.06] shadow-[0_4px_24px_-4px_rgba(0,0,0,0.03)] flex flex-col justify-between hover:shadow-lg transition-all group">
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-2xl bg-neutral-100 flex items-center justify-center text-neutral-800 group-hover:scale-105 transition-transform">
                <TrendingUp className="w-6 h-6" />
              </div>
              <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                Survei IKM 2024
              </span>
            </div>

            <div className="space-y-2">
              <div className="text-4xl sm:text-5xl font-light tracking-tight text-neutral-900 font-display">
                120%
              </div>
              <p className="text-xs sm:text-sm text-neutral-600 font-medium leading-snug">
                Peningkatan efisiensi waktu pemrosesan perizinan usaha dan pendampingan legalitas OSS-RBA di tingkat kelurahan.
              </p>
            </div>
          </div>

          {/* Card 2: Mini Portrait Cutout Card */}
          <div className="bg-neutral-100 rounded-3xl p-5 border border-black/[0.05] flex flex-col items-center justify-center text-center overflow-hidden relative group">
            <div className="w-28 h-28 rounded-2xl overflow-hidden bg-neutral-300 mb-3 shadow-md">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300"
                alt="Fauzi Bimo in action"
                className="w-full h-full object-cover grayscale contrast-110 group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="text-xs font-semibold text-neutral-900">Fauzi Bimo Nugroho</div>
            <div className="text-[11px] text-neutral-500">ASN UP PMPTSP Bintaro</div>
          </div>

          {/* Card 3: Experience Bullet 1 */}
          <div className="bg-white rounded-3xl p-6 border border-black/[0.06] shadow-[0_4px_24px_-4px_rgba(0,0,0,0.03)] flex items-start gap-4 sm:col-span-2 hover:shadow-md transition-shadow">
            <div className="w-9 h-9 rounded-full bg-[#111111] text-white flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <div className="text-sm font-semibold text-neutral-900">
                Pengalaman 8+ Tahun Pelayanan Publik DPMPTSP DKI Jakarta
              </div>
              <p className="text-xs text-neutral-500 leading-relaxed">
                Spesialisasi dalam tata kelola perizinan terpadu, verifikasi izin usaha berbasis risiko (OSS-RBA), izin lingkungan, rekomendasi teknis, dan konsultasi investasi daerah Jakarta Selatan.
              </p>
            </div>
          </div>

          {/* Card 4: Experience Bullet 2 (Basketball Community) */}
          <div className="bg-white rounded-3xl p-6 border border-black/[0.06] shadow-[0_4px_24px_-4px_rgba(0,0,0,0.03)] flex items-start gap-4 sm:col-span-2 hover:shadow-md transition-shadow">
            <div className="w-9 h-9 rounded-full bg-[#111111] text-white flex items-center justify-center shrink-0 mt-0.5">
              <HeartHandshake className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <div className="text-sm font-semibold text-neutral-900">
                Founder & Lead Organizer: Basket Rabu Bahagia (The Forum Bintaro)
              </div>
              <p className="text-xs text-neutral-500 leading-relaxed">
                Membangun ekosistem komunitas olahraga inklusif yang menghubungkan 150+ anggota aktif (aparatur, pelaku bisnis, warga Bintaro) setiap hari Rabu pukul 20:00 WIB di The Forum Sports Hub.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
