import { 
  MapPin, 
  ArrowUpRight, 
  ShieldCheck, 
  Flame, 
  FileCheck2, 
  TrendingUp, 
  Users, 
  CheckCircle2
} from 'lucide-react';
import { InstagramIcon, GithubIcon } from './Icons';

export const Hero = () => {
  return (
    <section id="beranda" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden court-grid">
      {/* Background glow flares inspired by Wolfpixel UI */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-cyan-500/15 via-emerald-500/10 to-orange-500/15 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute -top-10 right-0 w-96 h-96 bg-cyan-600/10 blur-[100px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-orange-600/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Civic Status Pill */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#121724]/90 border border-emerald-500/30 text-emerald-300 text-xs font-semibold shadow-inner">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>ASN DPMPTSP Provinsi DKI Jakarta</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#121724]/90 border border-white/10 text-slate-300 text-xs font-medium">
            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
            <span>UP PMPTSP Kelurahan Bintaro, Jakarta Selatan</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1E1612]/90 border border-orange-500/30 text-orange-300 text-xs font-medium">
            <Flame className="w-3.5 h-3.5 text-orange-400" />
            <span>Ketua Komunitas "Basket Rabu Bahagia"</span>
          </div>
        </div>

        {/* Main Grid: Headline & Profile Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Hero Text & Value Proposition */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-widest font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-emerald-400 to-orange-400">
                Official Public Service & Community Portfolio
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12]">
                Fauzi Bimo <br className="hidden sm:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400">
                  Nugroho
                </span>
              </h1>
              <p className="text-lg sm:text-xl font-medium text-slate-300 pt-1">
                Pelayanan Terpadu Satu Pintu & Fasilitasi Investasi Daerah
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Fauzi Bimo Nugroho adalah seorang <strong className="text-slate-200">Aparatur Sipil Negara (ASN) di DPMPTSP</strong>. Saat ini bertugas di <strong className="text-cyan-300">UP PMPTSP Kelurahan Bintaro</strong>, beliau ahli dalam mengelola urusan Pelayanan Perizinan dan Non Perizinan secara terpadu di tingkat Kota Administrasi Jakarta Selatan, mendorong penanaman modal melalui portofolio web modern, serta memimpin komunitas basket di Bintaro.
            </p>

            {/* Core Competency Quick Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-[#101420]/80 border border-white/5 flex items-start gap-2.5">
                <FileCheck2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div className="text-left">
                  <div className="text-xs font-bold text-white">Perizinan Terpadu</div>
                  <div className="text-[11px] text-slate-400">NIB & Izin Daerah</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#101420]/80 border border-white/5 flex items-start gap-2.5">
                <TrendingUp className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-left">
                  <div className="text-xs font-bold text-white">Promosi Investasi</div>
                  <div className="text-[11px] text-slate-400">Dokumentasi Web</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#101420]/80 border border-white/5 flex items-start gap-2.5">
                <Users className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
                <div className="text-left">
                  <div className="text-xs font-bold text-white">Basket Rabu Bahagia</div>
                  <div className="text-[11px] text-slate-400">The Forum Hub Bintaro</div>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-4">
              <a
                href="#konsultasi"
                className="px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-cyan-500 via-teal-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 shadow-lg shadow-cyan-500/25 flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Konsultasi Perizinan Online</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#basket-rabu-bahagia"
                className="px-5 py-3.5 rounded-xl font-bold text-sm text-orange-300 bg-[#1A130E] border border-orange-500/40 hover:bg-orange-500/10 hover:border-orange-500 flex items-center gap-2 transition-all"
              >
                <Flame className="w-4 h-4 text-orange-400" />
                <span>Join Basket Rabu Bahagia</span>
              </a>

              <a
                href="https://instagram.com/bimonugrahaa"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3.5 rounded-xl font-semibold text-sm text-slate-300 bg-[#121622] border border-white/10 hover:text-white hover:border-white/20 flex items-center gap-2 transition-all"
              >
                <InstagramIcon className="w-4 h-4 text-pink-400" />
                <span>@bimonugrahaa</span>
              </a>
            </div>
          </div>

          {/* Right Column: Wolfpixel Style Interactive Card Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Profile & Authority Card */}
              <div className="glass-panel p-6 sm:p-8 rounded-3xl relative overflow-hidden border border-white/10 shadow-2xl">
                {/* Decorative header gradient */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-cyan-400 via-emerald-400 to-orange-400" />

                {/* Profile Avatar Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500 via-teal-500 to-emerald-600 p-0.5 shadow-xl shadow-cyan-500/20">
                      <div className="w-full h-full rounded-[14px] bg-[#0E131F] flex flex-col items-center justify-center text-white">
                        <span className="text-2xl font-black tracking-wider">FBN</span>
                        <span className="text-[9px] text-cyan-300 font-mono">ASN-DKI</span>
                      </div>
                    </div>
                    <div className="absolute -bottom-1 -right-1 p-1 bg-emerald-500 rounded-lg text-white shadow-md">
                      <ShieldCheck className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white">Fauzi Bimo Nugroho</h3>
                    <p className="text-xs text-slate-400 font-medium">Pengelola Layanan Terpadu & Investasi</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="px-2 py-0.5 text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-md">
                        Kota Adm. Jakarta Selatan
                      </span>
                    </div>
                  </div>
                </div>

                {/* Service Metrics / Badges */}
                <div className="space-y-3.5 pt-2 border-t border-white/10">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-[#090C14]/80 border border-white/5">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                        <FileCheck2 className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white">Pelayanan Terpadu</div>
                        <div className="text-[11px] text-slate-400">NIB Berusaha & Non-Berusaha</div>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded-md">
                      100% Satu Pintu
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-[#090C14]/80 border border-white/5">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                        <TrendingUp className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white">Investasi Daerah</div>
                        <div className="text-[11px] text-slate-400">Web Potensi Bintaro</div>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-md">
                      Terdokumentasi
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-[#19110B]/80 border border-orange-500/20">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-orange-500/15 text-orange-400">
                        <Flame className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white">Basket Rabu Bahagia</div>
                        <div className="text-[11px] text-slate-400">Rabu 20:00 • The Forum Bintaro</div>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-orange-400 bg-orange-500/15 px-2 py-1 rounded-md">
                      Ketua Komunitas
                    </span>
                  </div>
                </div>

                {/* Floating Micro-Badge */}
                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    Birokrasi Melayani & Transparan
                  </span>
                  <a
                    href="https://github.com/bimonugrahaa12"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-slate-300 hover:text-white font-medium"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>bimonugrahaa12</span>
                  </a>
                </div>
              </div>

              {/* Floating Accent Card Top Right */}
              <div className="hidden sm:block absolute -top-5 -right-5 p-3 rounded-2xl bg-[#121624]/90 backdrop-blur-md border border-cyan-500/30 shadow-xl text-left animate-bounce duration-1000">
                <div className="text-[10px] uppercase font-bold text-cyan-400">Jadwal Basket</div>
                <div className="text-xs font-extrabold text-white">2 - 3x / Minggu</div>
              </div>

              {/* Floating Accent Card Bottom Left */}
              <div className="hidden sm:block absolute -bottom-5 -left-5 p-3 rounded-2xl bg-[#16120E]/90 backdrop-blur-md border border-orange-500/30 shadow-xl text-left">
                <div className="text-[10px] uppercase font-bold text-orange-400">The Forum Sports Hub</div>
                <div className="text-xs font-extrabold text-white">Bintaro, Jaksel</div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
