import React, { useEffect } from 'react';
import { X, ArrowUpRight, CheckCircle2, Globe, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { WorkDetailData } from '../data/works';
import { useApp } from '../context';
import { FormattedText } from './FormattedText';

interface WorkDetailModalProps {
  work: WorkDetailData | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking?: (type?: 'consultation' | 'basketball') => void;
}

export const WorkDetailModal: React.FC<WorkDetailModalProps> = ({
  work,
  isOpen,
  onClose,
  onOpenBooking,
}) => {
  const { language } = useApp();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!work) return null;

  const title = language === 'en' ? work.title.en : work.title.id;
  const detail = language === 'en' ? work.detail.en : work.detail.id;

  const handleCtaClick = () => {
    onClose();
    onOpenBooking?.(work.ctaAction);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-y-auto">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-neutral-950/70 dark:bg-black/80 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 24 }}
            transition={{ type: 'spring', damping: 28, stiffness: 350 }}
            className="relative w-full max-w-3xl max-h-[92dvh] flex flex-col bg-white dark:bg-[#121318] text-neutral-900 dark:text-neutral-100 rounded-t-3xl sm:rounded-3xl shadow-2xl border border-black/[0.08] dark:border-white/[0.1] overflow-hidden z-10 sm:my-auto"
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 bg-white/90 dark:bg-[#121318]/90 backdrop-blur-md border-b border-black/[0.06] dark:border-white/[0.08]">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 truncate">
                  {work.tag}
                </span>
                <span className="text-xs text-neutral-400 dark:text-neutral-500 shrink-0">
                  • {work.year}
                </span>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.08, rotate: 90 }}
                whileTap={{ scale: 0.92 }}
                onClick={onClose}
                className="w-11 h-11 sm:w-10 sm:h-10 shrink-0 rounded-full bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Tutup Detail"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto overscroll-contain px-4 sm:px-8 py-5 sm:py-7 pb-[calc(1.5rem+env(safe-area-inset-bottom))] space-y-5 sm:space-y-6">
              {/* Visual Banner */}
              <div className={`relative rounded-2xl overflow-hidden aspect-[16/9] max-h-[320px] ${work.bgTone} p-3 flex items-center justify-center`}>
                <img
                  src={work.image}
                  alt={title}
                  className="w-full h-full object-cover object-top rounded-xl shadow-sm"
                />
                {work.externalUrl && (
                  <div className="absolute top-5 left-5 px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md text-white text-[11px] font-medium tracking-wide flex items-center gap-2 shadow-lg border border-white/10">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{work.tag}</span>
                  </div>
                )}
              </div>

              {/* Title & Subtitle */}
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-normal tracking-tight text-neutral-900 dark:text-white font-display leading-snug">
                  <FormattedText text={title} />
                </h2>
                <p className="text-xs sm:text-sm font-medium text-neutral-500 dark:text-neutral-400">
                  {detail.subtitle}
                </p>
              </div>

              {/* Overview Paragraphs */}
              <div className="space-y-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                {detail.overview.map((p, idx) => (
                  <p key={idx}>
                    <FormattedText text={p} />
                  </p>
                ))}
              </div>

              {/* Role / Contribution Box */}
              <div className="p-4 sm:p-5 rounded-2xl bg-neutral-50 dark:bg-[#181A22] border border-black/[0.05] dark:border-white/[0.08] space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-neutral-900 dark:text-white">
                  <Sparkles className="w-4 h-4 text-neutral-700 dark:text-neutral-300 shrink-0" />
                  <span>{detail.roleTitle}</span>
                </div>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  <FormattedText text={detail.roleDesc} />
                </p>
              </div>

              {/* Key Highlights */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-neutral-900 dark:text-white">
                  {detail.highlightsTitle}
                </h3>
                <ul className="space-y-2.5">
                  {detail.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <FormattedText text={item} />
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer Actions: User chooses explicitly to visit web or open consultation/RSVP */}
              <div className="pt-5 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                {work.externalUrl && (
                  <a
                    href={work.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto min-h-11 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-900 dark:text-white text-xs font-semibold transition-colors"
                  >
                    <Globe className="w-4 h-4 shrink-0" />
                    <span>{detail.externalBtnLabel}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </a>
                )}

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleCtaClick}
                  className="w-full sm:w-auto min-h-11 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:bg-neutral-800 dark:hover:bg-neutral-200 text-xs font-semibold shadow-md transition-colors cursor-pointer"
                >
                  <span>{detail.ctaBtnLabel}</span>
                  <ArrowUpRight className="w-4 h-4 text-white dark:text-neutral-900 shrink-0" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
