import { 
  FileCheck2, 
  TrendingUp, 
  HelpCircle, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck 
} from 'lucide-react';

export const Services = () => {
  return (
    <section id="layanan" className="py-24 relative bg-[#090B10]">
      {/* Subtle background ambient line */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Keahlian & Pilar Tugas ASN DPMPTSP</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Layanan Terpadu Satu Pintu <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400">
              Kota Administrasi Jakarta Selatan
            </span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Berperan aktif di UP PMPTSP Kelurahan Bintaro dalam memberikan kepastian hukum, transparansi regulasi, dan kemudahan berusaha bagi masyarakat serta pelaku usaha.
          </p>
        </div>

        {/* 3 Core Pillars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Pillar 1: Pelayanan Perizinan & Nonperizinan */}
          <div className="glass-panel p-8 rounded-3xl relative overflow-hidden glass-panel-hover flex flex-col justify-between group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all pointer-events-none" />

            <div className="space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400 shadow-lg shadow-cyan-500/10">
                <FileCheck2 className="w-7 h-7" />
              </div>

              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">Pilar 01</span>
                <h3 className="text-2xl font-bold text-white mt-1 group-hover:text-cyan-300 transition-colors">
                  Pelayanan Perizinan & Nonperizinan
                </h3>
                <p className="text-sm text-slate-400 mt-2.5 leading-relaxed">
                  Mengurus izin berusaha maupun non-berusaha (seperti NIB dan berbagai izin daerah) dalam satu sistem terintegrasi.
                </p>
              </div>

              {/* Service Points */}
              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-2.5 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span><strong>NIB OSS-RBA:</strong> Penerbitan Nomor Induk Berusaha berbasis risiko untuk UMK dan Non-UMK.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span><strong>Izin Daerah Terpadu:</strong> Pengurusan izin lingkungan, reklame, izin operasional daerah terintegrasi JAKEVO.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span><strong>Verifikasi & Validasi:</strong> Pemeriksaan berkas administrasi dan kesesuaian tata ruang daerah.</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs font-semibold text-cyan-400/90">Satu Pintu & Terintegrasi</span>
              <a 
                href="#konsultasi" 
                className="inline-flex items-center gap-1.5 text-xs font-bold text-white hover:text-cyan-300 transition-colors"
              >
                <span>Ajukan Izin</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Pillar 2: Fasilitasi & Promosi Investasi */}
          <div id="investasi" className="glass-panel p-8 rounded-3xl relative overflow-hidden glass-panel-hover flex flex-col justify-between group border-emerald-500/20">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all pointer-events-none" />

            <div className="space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-500/10">
                <TrendingUp className="w-7 h-7" />
              </div>

              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">Pilar 02</span>
                <h3 className="text-2xl font-bold text-white mt-1 group-hover:text-emerald-300 transition-colors">
                  Fasilitasi & Promosi Investasi
                </h3>
                <p className="text-sm text-slate-400 mt-2.5 leading-relaxed">
                  Mendorong masuknya penanaman modal serta menyediakan informasi potensi investasi daerah, yang terdokumentasi melalui portofolio pengembangan web miliknya.
                </p>
              </div>

              {/* Service Points */}
              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-2.5 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Peluang Investasi Bintaro:</strong> Pemetaan kawasan potensial perdagangan, jasa, dan hunian komersial.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Pengembangan Web Inovatif:</strong> Membangun platform web informatif guna mendokumentasikan potensi daerah.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Kemitraan Strategis:</strong> Menjembatani investor dengan pelaku usaha lokal di Jakarta Selatan.</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs font-semibold text-emerald-400/90">Web-Documented Hub</span>
              <a 
                href="#portofolio-web" 
                className="inline-flex items-center gap-1.5 text-xs font-bold text-white hover:text-emerald-300 transition-colors"
              >
                <span>Lihat Portofolio Web</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Pillar 3: Konsultasi & Pendampingan */}
          <div className="glass-panel p-8 rounded-3xl relative overflow-hidden glass-panel-hover flex flex-col justify-between group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/20 transition-all pointer-events-none" />

            <div className="space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-400 shadow-lg shadow-amber-500/10">
                <HelpCircle className="w-7 h-7" />
              </div>

              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">Pilar 03</span>
                <h3 className="text-2xl font-bold text-white mt-1 group-hover:text-amber-300 transition-colors">
                  Konsultasi & Pendampingan
                </h3>
                <p className="text-sm text-slate-400 mt-2.5 leading-relaxed">
                  Memberikan informasi persyaratan, prosedur, regulasi, serta pendampingan langsung bagi para pelaku usaha.
                </p>
              </div>

              {/* Service Points */}
              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-2.5 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span><strong>Asistensi Teknis UMKM:</strong> Pendampingan step-by-step pendaftaran legalitas usaha sampai terbit.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span><strong>Klinik Regulasi:</strong> Penjelasan ketentuan zonasi, izin tata ruang, dan kewajiban perizinan.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span><strong>Helpdesk Tatap Muka:</strong> Melayani konsultasi langsung di kantor UP PMPTSP Kelurahan Bintaro.</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs font-semibold text-amber-400/90">Bimbingan Ramah & Solutif</span>
              <a 
                href="#konsultasi" 
                className="inline-flex items-center gap-1.5 text-xs font-bold text-white hover:text-amber-300 transition-colors"
              >
                <span>Jadwalkan Tatap Muka</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

        {/* Workflow Strip */}
        <div className="mt-16 p-6 sm:p-8 rounded-3xl bg-[#101420]/70 border border-white/5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <h4 className="text-base font-bold text-white">Alur Pelayanan Cepat & Pasti</h4>
              <p className="text-xs text-slate-400">Standar operasional prima di UP PMPTSP Kelurahan Bintaro, Pesanggrahan, Jakarta Selatan.</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full md:w-auto">
              <div className="px-3.5 py-2.5 rounded-xl bg-[#090C14] border border-white/5 text-center">
                <span className="text-[10px] text-cyan-400 font-bold block">01. KONSULTASI</span>
                <span className="text-xs font-semibold text-white">Identifikasi Kebutuhan</span>
              </div>
              <div className="px-3.5 py-2.5 rounded-xl bg-[#090C14] border border-white/5 text-center">
                <span className="text-[10px] text-teal-400 font-bold block">02. VERIFIKASI</span>
                <span className="text-xs font-semibold text-white">Validasi Dokumen</span>
              </div>
              <div className="px-3.5 py-2.5 rounded-xl bg-[#090C14] border border-white/5 text-center">
                <span className="text-[10px] text-emerald-400 font-bold block">03. ASISTENSI</span>
                <span className="text-xs font-semibold text-white">Input Sistem Terpadu</span>
              </div>
              <div className="px-3.5 py-2.5 rounded-xl bg-[#090C14] border border-white/5 text-center">
                <span className="text-[10px] text-emerald-300 font-bold block">04. TERBIT</span>
                <span className="text-xs font-semibold text-white">Izin Legal Sah</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
