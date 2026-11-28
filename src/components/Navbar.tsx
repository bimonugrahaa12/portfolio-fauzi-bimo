import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context';

interface NavbarProps {
  onOpenBooking: (type?: 'consultation' | 'basketball') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('#home');
  const { language, setLanguage, theme, toggleTheme, t } = useApp();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: t('navHome'), href: '#home' },
    { label: t('navAbout'), href: '#about' },
    { label: t('navShowcase'), href: '#showcase' },
    { label: t('navJourney'), href: '#journey' },
    { label: t('navWorks'), href: '#works' },
    { label: t('navArticles'), href: '#articles' },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          isScrolled
            ? 'pt-[calc(0.625rem+env(safe-area-inset-top))] pb-2.5 bg-[#F7F7F8]/90 dark:bg-[#0A0B0E]/90 backdrop-blur-md border-b border-black/[0.06] dark:border-white/[0.08] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] dark:shadow-[0_4px_25px_rgba(0,0,0,0.5)]'
            : 'pt-[calc(1rem+env(safe-area-inset-top))] pb-3 sm:pt-[calc(1.25rem+env(safe-area-inset-top))] sm:pb-4 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2">
            {/* Logo Monogram */}
            <motion.a
              href="#home"
              onClick={() => {
                setActiveLink('#home');
                setMobileMenuOpen(false);
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2.5 group cursor-pointer shrink-0 min-h-11 pr-1"
            >
              <div className="w-9 h-9 rounded-xl bg-[#111111] dark:bg-white text-white dark:text-black flex items-center justify-center font-bold text-sm tracking-tight shadow-sm transition-colors shrink-0">
                <span>FB</span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-semibold text-sm tracking-tight text-[#111111] dark:text-white transition-colors whitespace-nowrap">
                  Fauzi Bimo
                </span>
                <span className="hidden min-[380px]:block text-[10px] text-neutral-500 dark:text-neutral-400 font-medium truncate max-w-[165px] sm:max-w-none">
                  {t('navRole')}
                </span>
              </div>
            </motion.a>

            {/* Desktop Navigation Links (1024px+) */}
            <nav
              aria-label="Primary"
              className="hidden lg:flex items-center gap-1 bg-white/80 dark:bg-[#14151B]/80 border border-black/[0.06] dark:border-white/[0.08] p-1.5 rounded-full shadow-[0_2px_12px_rgba(0,0,0,0.03)] dark:shadow-none backdrop-blur-sm"
            >
              {navLinks.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveLink(link.href)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className={`relative px-3.5 py-2 text-xs font-medium rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                    activeLink === link.href 
                      ? 'text-black dark:text-white' 
                      : 'text-neutral-500 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                  }`}
                >
                  {activeLink === link.href && (
                    <motion.div
                      layoutId="active-pill"
                      className="absolute inset-0 bg-neutral-100 dark:bg-neutral-800 rounded-full -z-10"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                    />
                  )}
                  {link.label}
                </motion.a>
              ))}
            </nav>

            {/* Shared Right Actions (Mobile, Tablet & Desktop) */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              {/* Dual-Pill Language Switcher (ID | EN) with 44px touch expansion */}
              <div className="flex items-center p-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.08] border border-black/[0.06] dark:border-white/[0.08] text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setLanguage('id')}
                  aria-label="Ganti ke Bahasa Indonesia"
                  aria-pressed={language === 'id'}
                  className={`relative px-2.5 py-1.5 rounded-full transition-colors cursor-pointer before:content-[''] before:absolute before:-inset-y-2 before:-inset-x-0.5 ${
                    language === 'id'
                      ? 'text-white dark:text-neutral-900 font-extrabold'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                  }`}
                >
                  {language === 'id' && (
                    <motion.div
                      layoutId="active-lang-pill"
                      className="absolute inset-0 bg-[#111111] dark:bg-white rounded-full shadow-xs"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10">ID</span>
                </button>

                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  aria-label="Switch to English"
                  aria-pressed={language === 'en'}
                  className={`relative px-2.5 py-1.5 rounded-full transition-colors cursor-pointer before:content-[''] before:absolute before:-inset-y-2 before:-inset-x-0.5 ${
                    language === 'en'
                      ? 'text-white dark:text-neutral-900 font-extrabold'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                  }`}
                >
                  {language === 'en' && (
                    <motion.div
                      layoutId="active-lang-pill"
                      className="absolute inset-0 bg-[#111111] dark:bg-white rounded-full shadow-xs"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10">EN</span>
                </button>
              </div>

              {/* Dark Mode Toggle Button (>=44px tap area) */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.92, rotate: 180 }}
                onClick={toggleTheme}
                className="relative w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-black/[0.05] dark:bg-white/[0.08] flex items-center justify-center text-neutral-700 dark:text-neutral-200 border border-black/[0.06] dark:border-white/[0.08] hover:bg-black/[0.08] dark:hover:bg-white/[0.12] transition-colors cursor-pointer before:content-[''] before:absolute before:-inset-1"
                aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-neutral-700" />
                )}
              </motion.button>

              {/* Tablet & Desktop Primary CTA */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking('consultation');
                }}
                className="hidden sm:inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 min-h-10 rounded-full bg-[#111111] dark:bg-white text-white dark:text-neutral-900 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors text-xs font-semibold shadow-sm cursor-pointer whitespace-nowrap shrink-0 group"
              >
                <span>{t('navLetsChat')}</span>
                <span className="w-7 h-7 rounded-full bg-white/15 dark:bg-black/10 flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-white dark:text-neutral-900" />
                </span>
              </motion.button>

              {/* Mobile & Tablet Hamburger (<1024px) */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden relative w-11 h-11 rounded-full bg-white dark:bg-[#14151B] border border-black/[0.08] dark:border-white/[0.1] text-neutral-800 dark:text-white flex items-center justify-center shadow-xs cursor-pointer"
                aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile & Tablet Drawer (<1024px) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Navigasi Utama"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-30 bg-[#F7F7F8]/98 dark:bg-[#0A0B0E]/98 backdrop-blur-xl lg:hidden pt-[calc(5.25rem+env(safe-area-inset-top))] pb-[calc(1.75rem+env(safe-area-inset-bottom))] px-5 sm:px-8 flex flex-col justify-between overflow-y-auto overscroll-contain"
          >
            <nav aria-label="Mobile Navigation" className="space-y-1.5">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  onClick={() => {
                    setActiveLink(link.href);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center justify-between px-4 min-h-12 rounded-2xl text-xl sm:text-2xl font-medium transition-colors ${
                    activeLink === link.href
                      ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-900'
                      : 'text-neutral-800 dark:text-neutral-100 hover:bg-black/[0.04] dark:hover:bg-white/[0.06]'
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-60 shrink-0" />
                </motion.a>
              ))}
            </nav>

            <div className="pt-6 mt-6 border-t border-black/[0.08] dark:border-white/[0.1] space-y-3">
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking('consultation');
                }}
                className="w-full min-h-12 py-3.5 px-5 rounded-full bg-[#111111] dark:bg-white text-white dark:text-black font-semibold text-sm flex items-center justify-center gap-2 shadow-sm"
              >
                <span>{t('heroCtaConsult')}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking('basketball');
                }}
                className="w-full min-h-12 py-3.5 px-5 rounded-full bg-white dark:bg-[#14151B] border border-black/[0.1] dark:border-white/[0.1] text-neutral-800 dark:text-white font-medium text-sm flex items-center justify-center gap-2"
              >
                <span>{t('heroCtaBasket')}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
