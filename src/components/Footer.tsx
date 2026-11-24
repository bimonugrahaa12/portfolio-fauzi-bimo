import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { InstagramIcon, GithubIcon } from './Icons';

interface FooterProps {
  onOpenBooking: (type?: 'consultation' | 'basketball') => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  const [copied, setCopied] = useState(false);
  const email = 'fauzibimon@gmail.com';

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <footer className="bg-[#0E0F12] text-white pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      {/* Background soft glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-white/[0.02] blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 relative z-10">
        
        {/* Call-to-action Section inside Footer (Got a Vision?) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto space-y-6"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white font-display">
            Got a Vision? Let's Bring It to Life!
          </h2>

          <p className="text-sm sm:text-base text-neutral-400 font-light leading-relaxed">
            Siap bersinergi untuk kemudahan berusaha di Jakarta Selatan, asistensi legalitas izin usaha terpadu, atau bermain bersama di Basket Rabu Bahagia.
          </p>

          <div className="pt-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onOpenBooking('consultation')}
              className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-3 rounded-full bg-white text-neutral-900 hover:bg-neutral-100 transition-colors text-xs sm:text-sm font-semibold shadow-lg"
            >
              <span>Let's Talk</span>
              <span className="w-7 h-7 rounded-full bg-neutral-900 text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-4 h-4 text-white" />
              </span>
            </motion.button>
          </div>
        </motion.div>

        {/* Huge Email Header with Click-to-Copy Feedback */}
        <div className="text-center pt-8 border-t border-white/10 flex flex-col items-center">
          <div className="relative inline-flex items-center gap-3">
            <motion.a
              href={`mailto:${email}`}
              whileHover={{ scale: 1.02 }}
              className="inline-block text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-neutral-300 hover:text-white transition-colors font-display select-all"
            >
              {email}
            </motion.a>

            <motion.button
              type="button"
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleCopyEmail}
              className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-neutral-300 hover:text-white transition-colors"
              title="Salin alamat email"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </motion.button>
          </div>

          <AnimatePresence>
            {copied && (
              <motion.span
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="text-xs text-emerald-400 font-medium mt-2"
              >
                ✓ Email disalin ke clipboard!
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation & Social Links */}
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
            <motion.a
              href="https://instagram.com/bimonugrahaa"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Fauzi Bimo Nugroho"
              whileHover={{ scale: 1.15, rotate: 6 }}
              whileTap={{ scale: 0.9 }}
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-neutral-300 hover:text-white shadow-sm"
            >
              <InstagramIcon className="w-4 h-4" />
            </motion.a>

            <motion.a
              href="https://github.com/bimonugrahaa12"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub bimonugrahaa12"
              whileHover={{ scale: 1.15, rotate: -6 }}
              whileTap={{ scale: 0.9 }}
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-neutral-300 hover:text-white shadow-sm"
            >
              <GithubIcon className="w-4 h-4" />
            </motion.a>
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
