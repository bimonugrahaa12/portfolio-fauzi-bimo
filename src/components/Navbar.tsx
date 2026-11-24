import { useState, useEffect } from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';
import { isSupabaseConfigured } from '../lib/supabase';
import { InstagramIcon, GithubIcon } from './Icons';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Beranda', href: '#beranda' },
    { label: 'Layanan ASN', href: '#layanan' },
    { label: 'Promosi Investasi', href: '#investasi' },
    { label: 'Web Portofolio', href: '#portofolio-web' },
    { label: 'Komunitas Basket', href: '#basket-rabu-bahagia' },
    { label: 'Konsultasi', href: '#konsultasi' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'py-3 bg-[#08090D]/85 backdrop-blur-md border-b border-white/10 shadow-2xl' : 'py-5 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Identity */}
          <a href="#beranda" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-500 p-0.5 shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#090A0F] rounded-[10px] flex items-center justify-center font-bold text-white tracking-wider">
                FB
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-base tracking-tight text-white group-hover:text-cyan-400 transition-colors">
                Fauzi Bimo Nugroho
              </span>
              <span className="text-[11px] font-medium text-emerald-400/90 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                ASN UP PMPTSP Kelurahan Bintaro
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#121622]/70 border border-white/10 px-4 py-1.5 rounded-full backdrop-blur-md">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-full transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions & Socials */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Supabase Status Pill */}
            <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#161B26] border border-white/5 text-[11px] text-slate-400">
              <span className={`w-2 h-2 rounded-full ${isSupabaseConfigured ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
              <span>Supabase: {isSupabaseConfigured ? 'Aktif' : 'Demo Local'}</span>
            </div>

            <a
              href="https://instagram.com/bimonugrahaa"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Fauzi Bimo Nugroho"
              className="p-2 rounded-xl bg-[#161B26] border border-white/10 text-slate-300 hover:text-pink-400 hover:border-pink-500/30 transition-all hover:scale-105"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>

            <a
              href="https://github.com/bimonugrahaa12"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub bimonugrahaa12"
              className="p-2 rounded-xl bg-[#161B26] border border-white/10 text-slate-300 hover:text-white hover:border-white/30 transition-all hover:scale-105"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <a
              href="#konsultasi"
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 shadow-md shadow-cyan-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Jadwal Konsultasi</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-[#161B26] border border-white/10 text-slate-300 hover:text-white focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 px-4 sm:px-6">
          <div className="p-4 rounded-2xl bg-[#0F131D] border border-white/10 shadow-2xl space-y-3">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <a
                  href="https://instagram.com/bimonugrahaa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-[#181E2E] text-slate-300 hover:text-pink-400"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://github.com/bimonugrahaa12"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-[#181E2E] text-slate-300 hover:text-white"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
              </div>

              <a
                href="#konsultasi"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-500 to-emerald-500"
              >
                Konsultasi Perizinan
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
