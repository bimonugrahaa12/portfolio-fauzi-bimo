import React, { useEffect } from 'react';
import { X, ArrowUpRight, Award, Trophy, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { AchievementItem } from '../data/achievements';
import { useApp } from '../context';
import { FormattedText } from './FormattedText';

interface AchievementDetailModalProps {
  achievement: AchievementItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const AchievementDetailModal: React.FC<AchievementDetailModalProps> = ({
  achievement,
  isOpen,
  onClose,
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

  if (!achievement) return null;

  const title = language === 'en' ? achievement.title.en : achievement.title.id;
  const badge = language === 'en' ? achievement.badge.en : achievement.badge.id;
  const issuer = language === 'en' ? achievement.issuer.en : achievement.issuer.id;
  const subtitle = language === 'en' ? achievement.subtitle.en : achievement.subtitle.id;
  const details = language === 'en' ? achievement.details.en : achievement.details.id;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-neutral-950/70 dark:bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 24 }}
            transition={{ type: 'spring', damping: 28, stiffness: 350 }}
            className="relative w-full max-w-2xl max-h-[90vh] flex flex-col bg-white dark:bg-[#121318] text-neutral-900 dark:text-neutral-100 rounded-3xl shadow-2xl border border-black/[0.08] dark:border-white/[0.1] overflow-hidden z-10 my-auto"
          >
            {/* Header Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-white/90 dark:bg-[#121318]/90 backdrop-blur-md border-b border-black/[0.06] dark:border-white/[0.08]">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200">
                  {achievement.category === 'asn' ? (
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Trophy className="w-3.5 h-3.5 text-amber-500" />
                  )}
                  <span>{badge}</span>
                </span>
                <span className="text-xs text-neutral-400 dark:text-neutral-500">
                  • {achievement.year}
                </span>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 flex items-center justify-center transition-colors"
                aria-label="Tutup"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto px-6 sm:px-8 py-6 space-y-6">
              <div className={`relative rounded-2xl overflow-hidden aspect-[16/9] max-h-[280px] ${achievement.bgColor} p-3`}>
                <img
                  src={achievement.image}
                  alt={title}
                  className="w-full h-full object-cover rounded-xl shadow-sm"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  <Award className="w-4 h-4 text-neutral-400" />
                  <span>{issuer}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white leading-snug">
                  <FormattedText text={title} />
                </h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  <FormattedText text={subtitle} />
                </p>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-neutral-50 dark:bg-[#181A22] border border-black/[0.05] dark:border-white/[0.08] space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  {language === 'en' ? 'Verified Achievement Notes' : 'Rincian Capaian & Dokumentasi'}
                </h3>
                <ul className="space-y-2.5">
                  {details.map((line, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <FormattedText text={line} />
                    </li>
                  ))}
                </ul>
              </div>

              {achievement.url && (
                <div className="pt-4 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-end">
                  <a
                    href={achievement.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:bg-neutral-800 dark:hover:bg-neutral-200 text-xs font-semibold shadow-sm transition-colors"
                  >
                    <span>
                      {language === 'en' ? 'Verify Official Reference' : 'Lihat Referensi Resmi'}
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
