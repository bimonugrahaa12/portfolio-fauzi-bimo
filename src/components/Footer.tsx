import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { InstagramIcon, GithubIcon } from './Icons';

interface FooterProps {
  onOpenBooking: (type?: 'consultation' | 'basketball') => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  return (
    <footer className="bg-[#0E0F12] text-white pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Call-to-action Section inside Footer (Got a Vision?) */}
        <div className="text-center max-w-2xl mx-auto space-y-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white font-display">
            Got a Vision? Let's Bring It to Life!
          </h2>

          <p className="text-sm sm:text-base text-neutral-400 font-light leading-relaxed">
            Siap bersinergi untuk kemudahan berusaha di Jakarta Selatan, asistensi legalitas izin usaha terpadu, atau bermain bersama di Basket Rabu Bahagia.
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => onOpenBooking('consultation')}
              className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-3 rounded-full bg-white text-neutral-900 hover:bg-neutral-100 transition-all text-xs sm:text-sm font-semibold shadow-lg hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Let's Talk</span>
              <span className="w-7 h-7 rounded-full bg-neutral-900 text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-4 h-4 text-white" />
              </span>
            </button>
          </div>
        </div>

        {/* Huge Email Header (Exact Dribbble signature element) */}
        <div className="text-center pt-8 border-t border-white/10">
          <a
            href="mailto:fauzibimon@gmail.com"
            className="inline-block text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-neutral-300 hover:text-white transition-colors font-display select-all"
          >
            fauzibimon@gmail.com
          </a>
        </div>

        {/* Navigation & Office Links */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-6 border-t border-white/10 text-xs text-neutral-400">
          {/* Nav links */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a href="#home" className="hover:text-white transition-colors">Home</a>
            <a href="#about" className="hover:text-white transition-colors">About Me</a>
            <a href="#showcase" className="hover:text-white transition-colors">Showcase</a>
            <a href="#journey" className="hover:text-white transition-colors">Journey</a>
            <a href="#works" className="hover:text-white transition-colors">Latest Works</a>
            <a href="#articles" className="hover:text-white transition-colors">Articles</a>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com/bimonugrahaa"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Fauzi Bimo Nugroho"
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-neutral-300 hover:text-white"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>

            <a
              href="https://github.com/bimonugrahaa12"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub bimonugrahaa12"
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-neutral-300 hover:text-white"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-4 text-center text-[11px] text-neutral-500">
          <p>
            © 2026 Fauzi Bimo Nugroho. ASN DPMPTSP Provinsi DKI Jakarta (UP PMPTSP Kelurahan Bintaro) & Ketua Basket Rabu Bahagia.
          </p>
          <p className="mt-1 text-neutral-600">
            Design inspired by wolfpixel Dribbble aesthetic.
          </p>
        </div>

      </div>
    </footer>
  );
};
