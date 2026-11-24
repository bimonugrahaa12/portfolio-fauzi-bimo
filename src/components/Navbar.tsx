import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { isSupabaseConfigured } from '../lib/supabase';

interface NavbarProps {
  onOpenBooking: (type?: 'consultation' | 'basketball') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Me', href: '#about' },
    { label: 'Showcase', href: '#showcase' },
    { label: 'Journey', href: '#journey' },
    { label: 'Latest Works', href: '#works' },
    { label: 'Articles', href: '#articles' },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'py-3 bg-[#F7F7F8]/85 backdrop-blur-md border-b border-black/[0.06] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)]'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo Monogram */}
            <motion.a
              href="#home"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2.5 group"
            >
              <div className="w-9 h-9 rounded-xl bg-[#111111] text-white flex items-center justify-center font-bold text-sm tracking-tight shadow-sm group-hover:bg-neutral-800 transition-colors">
                <span>FB</span>
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-sm tracking-tight text-[#111111]">
                  Fauzi Bimo
                </span>
                <span className="text-[10px] text-neutral-500 font-medium">
                  ASN DPMPTSP & Sports Lead
                </span>
              </div>
            </motion.a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1 bg-white/80 border border-black/[0.06] p-1.5 rounded-full shadow-[0_2px_12px_rgba(0,0,0,0.03)] backdrop-blur-sm">
              {navLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setActiveLink(link.href)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors ${
                    activeLink === link.href ? 'text-black' : 'text-neutral-500 hover:text-black'
                  }`}
                >
                  {activeLink === link.href && (
                    <motion.div
                      layoutId="active-pill"
                      className="absolute inset-0 bg-neutral-100 rounded-full -z-10"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                    />
                  )}
                  {link.label}
                </motion.a>
              ))}
            </nav>

            {/* Right Action: Button-in-Button CTA */}
            <div className="hidden sm:flex items-center gap-3">
              {/* Cloud DB indicator */}
              <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/[0.04] text-[11px] text-neutral-600">
                <span className={`w-2 h-2 rounded-full ${isSupabaseConfigured ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
                <span>{isSupabaseConfigured ? 'Supabase Online' : 'Local Storage Mode'}</span>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => onOpenBooking('consultation')}
                className="group inline-flex items-center gap-2.5 pl-5 pr-2 py-1.5 rounded-full bg-[#111111] text-white hover:bg-neutral-800 transition-colors text-xs font-medium shadow-sm"
              >
                <span>Let's Chat</span>
                <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-white" />
                </span>
              </motion.button>
            </div>

            {/* Mobile Hamburger Toggle */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-full bg-white border border-black/[0.08] text-neutral-800"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer with Staggered Entrance */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 bg-[#F7F7F8]/95 backdrop-blur-xl md:hidden pt-24 px-6 flex flex-col justify-between pb-10"
          >
            <div className="space-y-4">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-2xl font-medium text-neutral-800 hover:text-black transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>

            <div className="pt-8 border-t border-black/[0.08] space-y-3">
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking('consultation');
                }}
                className="w-full py-3.5 rounded-full bg-[#111111] text-white font-medium text-sm flex items-center justify-center gap-2"
              >
                <span>Konsultasi Izin Usaha</span>
                <ArrowUpRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking('basketball');
                }}
                className="w-full py-3.5 rounded-full bg-white border border-black/[0.1] text-neutral-800 font-medium text-sm flex items-center justify-center gap-2"
              >
                <span>Join Basket Rabu Bahagia</span>
                <ArrowUpRight className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
