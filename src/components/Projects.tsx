import { 
  Laptop, 
  ExternalLink, 
  Sparkles, 
  Code2 
} from 'lucide-react';
import type { PortfolioWebProject } from '../types';
import { GithubIcon } from './Icons';

export const Projects = () => {
  const projects: PortfolioWebProject[] = [
    {
      id: 'sip-bintaro',
      title: 'SIP-Bintaro (Sistem Informasi Potensi Investasi Bintaro)',
      category: 'Investasi & Geospasial',
      description: 'Platform digital yang mendokumentasikan dan memetakan potensi penanaman modal di kawasan Kelurahan Bintaro, mencakup analisis zonasi komersial, peluang UMKM, dan profil demografi ramah investasi.',
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Leaflet GIS'],
      stats: '150+ Titik Potensi Terpetakan',
      githubUrl: 'https://github.com/bimonugrahaa12/sip-bintaro',
      highlights: [
        'Katalog interaktif klaster bisnis & kuliner Bintaro',
        'Peta regulasi tata ruang terintegrasi',
        'Dasbor pemantauan minat investor lokal'
      ]
    },
    {
      id: 'nib-fasttrack',
      title: 'Portal Asistensi NIB Digital Jakarta Selatan',
      category: 'Pelayanan Publik & Otomasi',
      description: 'Aplikasi panduan mandiri bagi pelaku usaha untuk mempersiapkan KBLI, kelengkapan berkas OSS-RBA, dan estimasi waktu terbit izin sebelum mengajukan di loket UP PMPTSP.',
      tags: ['React', 'Vite', 'Supabase Auth & DB', 'Lucide UI'],
      stats: '98% Tingkat Kepuasan Pemohon',
      githubUrl: 'https://github.com/bimonugrahaa12/asistensi-nib-jaksel',
      highlights: [
        'Pencarian KBLI berbasis risiko cerdas',
        'Simulasi berkas izin berusaha & non-berusaha',
        'Checklist verifikasi mandiri bebas kendala'
      ]
    },
    {
      id: 'katalog-umkm-jaksel',
      title: 'Katalog Promosi Produk UMKM Kelurahan Bintaro',
      category: 'Promosi Usaha & Pemberdayaan',
      description: 'Showcase digital komoditas unggulan dan produk wirausaha lokal binaan untuk mendorong daya saing produk serta membuka akses kemitraan B2B dengan investor retail di kawasan Pesanggrahan.',
      tags: ['React', 'Tailwind CSS', 'Supabase Storage', 'Responsive'],
      stats: '60+ Mitra Usaha Binaan',
      githubUrl: 'https://github.com/bimonugrahaa12/katalog-umkm-bintaro',
      highlights: [
        'Etalase produk dengan status izin legal terverifikasi',
        'Integrasi tautan kontak langsung ke pelaku usaha',
        'Mendukung gerakan Belanja Produk Lokal'
      ]
    }
  ];

  return (
    <section id="portofolio-web" className="py-24 relative bg-[#08090D] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
              <Laptop className="w-3.5 h-3.5" />
              <span>Inovasi Digital & Dokumentasi Investasi</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Portofolio Pengembangan Web
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Mewujudkan komitmen fasilitasi dan promosi investasi daerah melalui aplikasi web modern yang transparan, mudah diakses, dan terdokumentasi rapi di GitHub.
            </p>
          </div>

          <a
            href="https://github.com/bimonugrahaa12"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#121622] border border-white/10 hover:border-emerald-500/40 text-slate-200 hover:text-white transition-all group shrink-0"
          >
            <GithubIcon className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-bold">Kunjungi GitHub: bimonugrahaa12</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div 
              key={project.id}
              className="glass-panel p-7 rounded-3xl relative overflow-hidden glass-panel-hover flex flex-col justify-between group"
            >
              <div className="space-y-5">
                {/* Header Tag & Number */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md">
                    {project.category}
                  </span>
                  <span className="text-xs font-mono text-slate-500">0{idx + 1}</span>
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-2.5 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Highlights */}
                <div className="p-3.5 rounded-2xl bg-[#0B0E16] border border-white/5 space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Fitur Utama:</span>
                  {project.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                      <Sparkles className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tags.map(tag => (
                    <span 
                      key={tag}
                      className="px-2.5 py-0.5 text-[10px] font-medium rounded-md bg-[#161B28] text-slate-300 border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer Links & Stats */}
              <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs font-semibold text-cyan-400">{project.stats}</span>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs font-bold text-white bg-white/5 hover:bg-emerald-500 hover:text-black px-3 py-1.5 rounded-xl transition-all"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>Repository</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Git Notice Banner */}
        <div className="mt-12 p-5 rounded-2xl bg-[#0F1420] border border-cyan-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 shrink-0">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white">Repository Terpusat di GitHub bimonugrahaa12</h4>
              <p className="text-[11px] text-slate-400">Seluruh kode sumber pengembangan web portofolio ini dikelola di akun GitHub resmi <strong>bimonugrahaa12</strong>.</p>
            </div>
          </div>

          <a
            href="https://github.com/bimonugrahaa12"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl text-xs font-bold text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 transition-all shrink-0"
          >
            Lihat Profil GitHub
          </a>
        </div>

      </div>
    </section>
  );
};
