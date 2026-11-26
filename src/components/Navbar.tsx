import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context';
import { isSupabaseConfigured } from '../lib/supabase';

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
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'py-3 bg-[#F7F7F8]/85 dark:bg-[#0A0B0E]/85 backdrop-blur-md border-b border-black/[0.06] dark:border-white/[0.08] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] dark:shadow-[0_4px_25px_rgba(0,0,0,0.5)]'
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
              className="flex items-center gap-2.5 group cursor-pointer shrink-0 whitespace-nowrap"
            >
              <div className="w-9 h-9 rounded-xl bg-[#111111] dark:bg-white text-white dark:text-black flex items-center justify-center font-bold text-sm tracking-tight shadow-sm transition-colors">
                <span>FB</span>
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-sm tracking-tight text-[#111111] dark:text-white transition-colors">
                  Fauzi Bimo
                </span>
                <span className="text-[10px] text-neutral-500 dark:text-neutral-400 font-medium">
                  {t('navRole')}
                </span>
              </div>
            </motion.a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 bg-white/80 dark:bg-[#14151B]/80 border border-black/[0.06] dark:border-white/[0.08] p-1.5 rounded-full shadow-[0_2px_12px_rgba(0,0,0,0.03)] dark:shadow-none backdrop-blur-sm">
              {navLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setActiveLink(link.href)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative px-3 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer whitespace-nowrap ${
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

            {/* Actions: Dual-Pill Language Switcher, Dark Mode Switcher, and CTA Button */}
            <div className="hidden sm:flex items-center gap-2.5">
              {/* Dual-Pill Language Switcher (ID | EN) */}
              <div className="flex items-center p-0.5 rounded-full bg-black/[0.04] dark:bg-white/[0.08] border border-black/[0.06] dark:border-white/[0.08] text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setLanguage('id')}
                  className={`relative px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                    language === 'id'
                      ? 'text-white dark:text-neutral-900 font-extrabold'
                      : 'text-neutral-500 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                  }`}
                  title="Bahasa Indonesia"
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
                  className={`relative px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                    language === 'en'
                      ? 'text-white dark:text-neutral-900 font-extrabold'
                      : 'text-neutral-500 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                  }`}
                  title="English"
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

              {/* Dark Mode Toggle Button */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92, rotate: 180 }}
                onClick={toggleTheme}
                className="w-8 h-8 rounded-full bg-black/[0.04] dark:bg-white/[0.08] flex items-center justify-center text-neutral-700 dark:text-neutral-200 border border-black/[0.06] dark:border-white/[0.08] hover:bg-black/[0.08] dark:hover:bg-white/[0.12] transition-colors cursor-pointer"
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-neutral-700" />
                )}
              </motion.button>

              {/* Supabase status indicator */}
              <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.05] text-[11px] text-neutral-600 dark:text-neutral-400">
                <span className={`w-2 h-2 rounded-full ${isSupabaseConfigured ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
                <span>{isSupabaseConfigured ? t('navSupabaseOnline') : t('navSupabaseLocal')}</span>
              </div>

              {/* Primary CTA */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => onOpenBooking('consultation')}
                className="group inline-flex items-center gap-2.5 pl-5 pr-2 py-1.5 rounded-full bg-[#111111] dark:bg-white text-white dark:text-neutral-900 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors text-xs font-semibold shadow-sm ml-1 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{t('navLetsChat')}</span>
                <span className="w-6 h-6 rounded-full bg-white/15 dark:bg-black/10 flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-white dark:text-neutral-900" />
                </span>
              </motion.button>
            </div>

            {/* Mobile Actions: Language Dual Pill, Theme Toggle, & Hamburger */}
            <div className="flex sm:hidden items-center gap-1.5">
              <div className="flex items-center p-0.5 rounded-full bg-black/[0.04] dark:bg-white/[0.08] text-[10px] font-bold">
                <button
                  type="button"
                  onClick={() => setLanguage('id')}
                  className={`px-2 py-0.5 rounded-full ${language === 'id' ? 'bg-[#111111] dark:bg-white text-white dark:text-black' : 'text-neutral-500'}`}
                >
                  ID
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-2 py-0.5 rounded-full ${language === 'en' ? 'bg-[#111111] dark:bg-white text-white dark:text-black' : 'text-neutral-500'}`}
                >
                  EN
                </button>
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                className="p-1.5 rounded-full bg-black/[0.04] dark:bg-white/[0.08] text-neutral-800 dark:text-white"
              >
                {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5" />}
              </button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-1.5 rounded-full bg-white dark:bg-[#14151B] border border-black/[0.08] dark:border-white/[0.1] text-neutral-800 dark:text-white"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </motion.button>
            </div>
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
            className="fixed inset-0 z-30 bg-[#F7F7F8]/95 dark:bg-[#0A0B0E]/95 backdrop-blur-xl md:hidden pt-24 px-6 flex flex-col justify-between pb-10"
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
                  className="block text-2xl font-medium text-neutral-800 dark:text-neutral-100 hover:text-black dark:hover:text-white transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>

            <div className="pt-8 border-t border-black/[0.08] dark:border-white/[0.1] space-y-3">
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking('consultation');
                }}
                className="w-full py-3.5 rounded-full bg-[#111111] dark:bg-white text-white dark:text-black font-semibold text-sm flex items-center justify-center gap-2"
              >
                <span>{t('heroCtaConsult')}</span>
                <ArrowUpRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking('basketball');
                }}
                className="w-full py-3.5 rounded-full bg-white dark:bg-[#14151B] border border-black/[0.1] dark:border-white/[0.1] text-neutral-800 dark:text-white font-medium text-sm flex items-center justify-center gap-2"
              >
                <span>{t('heroCtaBasket')}</span>
                <ArrowUpRight className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
