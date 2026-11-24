import { 
  MapPin, 
  Flame, 
  ArrowUp, 
  ShieldCheck 
} from 'lucide-react';
import { InstagramIcon, GithubIcon } from './Icons';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050608] border-t border-white/10 text-slate-400 text-xs pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Identity & Bio */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-500 p-0.5">
                <div className="w-full h-full bg-[#090A0F] rounded-[10px] flex items-center justify-center font-bold text-white text-xs">
                  FB
                </div>
              </div>
              <div>
                <div className="font-bold text-sm text-white">Fauzi Bimo Nugroho</div>
                <div className="text-[11px] text-emerald-400">ASN UP PMPTSP Kelurahan Bintaro</div>
              </div>
            </div>

            <p className="text-slate-400 leading-relaxed text-xs">
              Aparatur Sipil Negara di Dinas Penanaman Modal dan Pelayanan Terpadu Satu Pintu (DPMPTSP) Provinsi DKI Jakarta. Mengabdi di UP PMPTSP Kelurahan Bintaro, Kota Administrasi Jakarta Selatan. Melayani perizinan terpadu, fasilitasi promosi investasi daerah, dan Ketua Komunitas Basket Rabu Bahagia.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://instagram.com/bimonugrahaa"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#121622] border border-white/10 hover:border-pink-500/40 text-slate-300 hover:text-pink-400 transition-all flex items-center gap-2"
              >
                <InstagramIcon className="w-4 h-4" />
                <span className="text-[11px] font-semibold">@bimonugrahaa</span>
              </a>

              <a
                href="https://github.com/bimonugrahaa12"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#121622] border border-white/10 hover:border-white/30 text-slate-300 hover:text-white transition-all flex items-center gap-2"
              >
                <GithubIcon className="w-4 h-4" />
                <span className="text-[11px] font-semibold">bimonugrahaa12</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Navigasi Utama</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#beranda" className="hover:text-cyan-400 transition-colors">Beranda & Profil</a>
              </li>
              <li>
                <a href="#layanan" className="hover:text-cyan-400 transition-colors">Pelayanan Perizinan & NIB</a>
              </li>
              <li>
                <a href="#investasi" className="hover:text-cyan-400 transition-colors">Fasilitasi Promosi Investasi</a>
              </li>
              <li>
                <a href="#portofolio-web" className="hover:text-cyan-400 transition-colors">Portofolio Web Bintaro</a>
              </li>
              <li>
                <a href="#basket-rabu-bahagia" className="hover:text-orange-400 transition-colors">Komunitas Basket Rabu Bahagia</a>
              </li>
              <li>
                <a href="#konsultasi" className="hover:text-cyan-400 transition-colors">Jadwal Konsultasi Online</a>
              </li>
            </ul>
          </div>

          {/* Location & Sports Hub */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Lokasi & Komunitas</h4>
            
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Lokasi Dinas:</strong> UP PMPTSP Kelurahan Bintaro, Jl. Bintaro Permai No. 1, Pesanggrahan, Jakarta Selatan.
                </span>
              </div>

              <div className="flex items-start gap-2">
                <Flame className="w-3.5 h-3.5 text-orange-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Homecourt Basket:</strong> The Forum Sports Hub Bintaro, Jakarta Selatan (Rabu 20:00 WIB).
                </span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141824] hover:bg-[#1E2436] text-slate-300 hover:text-white transition-all text-[11px]"
              >
                <ArrowUp className="w-3 h-3" />
                <span>Kembali ke Atas</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} Fauzi Bimo Nugroho. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Satu Pintu Jakarta Selatan
            </span>
            <span>•</span>
            <span>Database: Supabase</span>
            <span>•</span>
            <a 
              href="https://github.com/bimonugrahaa12" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white"
            >
              GitHub @bimonugrahaa12
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
