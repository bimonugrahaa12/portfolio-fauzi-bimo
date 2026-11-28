import React, { useEffect } from 'react';
import { X, ArrowUpRight, CheckCircle2, ShieldCheck, Lightbulb, Info, Calendar, Clock, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { ArticleData } from '../data/articles';
import { useApp } from '../context';
import { FormattedText } from './FormattedText';

interface ArticleModalProps {
  article: ArticleData | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking?: (type?: 'consultation' | 'basketball') => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({
  article,
  isOpen,
  onClose,
  onOpenBooking,
}) => {
  const { language } = useApp();

  // Close on Escape key and lock body scroll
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

  if (!article) return null;

  const content = language === 'en' ? article.content.en : article.content.id;
  const title = language === 'en' ? article.title.en : article.title.id;
  const category = language === 'en' ? article.category.en : article.category.id;
  const role = language === 'en' ? article.author.role.en : article.author.role.id;
  const externalLabel = language === 'en' 
    ? article.externalLabel?.en 
    : article.externalLabel?.id;

  const handleCtaClick = () => {
    onClose();
    if (article.ctaAction) {
      onOpenBooking?.(article.ctaAction);
    } else {
      onOpenBooking?.('consultation');
    }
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
            className="relative w-full max-w-4xl max-h-[92dvh] flex flex-col bg-white dark:bg-[#121318] text-neutral-900 dark:text-neutral-100 rounded-t-3xl sm:rounded-3xl shadow-2xl border border-black/[0.08] dark:border-white/[0.1] overflow-hidden z-10 sm:my-auto"
          >
            {/* Top Bar with sticky close button */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 bg-white/90 dark:bg-[#121318]/90 backdrop-blur-md border-b border-black/[0.06] dark:border-white/[0.08]">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 truncate">
                  {category}
                </span>
                <span className="text-xs text-neutral-400 dark:text-neutral-500 hidden sm:inline truncate">
                  {article.tag}
                </span>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.08, rotate: 90 }}
                whileTap={{ scale: 0.92 }}
                onClick={onClose}
                className="w-11 h-11 sm:w-10 sm:h-10 shrink-0 rounded-full bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Tutup Artikel"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Scrollable Article Body */}
            <div className="overflow-y-auto overscroll-contain px-4 sm:px-10 py-6 sm:py-8 pb-[calc(1.5rem+env(safe-area-inset-bottom))] space-y-6 sm:space-y-8">
              
              {/* Meta Info: Date, Read Time */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-500 dark:text-neutral-400">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                  {article.date}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-neutral-400" />
                  {article.readTime}
                </span>
              </div>

              {/* Huge Article Title */}
              <h1 className="text-2xl sm:text-4xl font-normal tracking-tight text-neutral-900 dark:text-white font-display leading-tight">
                <FormattedText text={title} />
              </h1>

              {/* Author Row */}
              <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-neutral-50 dark:bg-[#181A22] border border-black/[0.05] dark:border-white/[0.06]">
                <div className="w-11 h-11 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-bold flex items-center justify-center text-sm shadow-sm flex-shrink-0">
                  {article.author.avatarText}
                </div>
                <div>
                  <div className="text-sm font-semibold text-neutral-900 dark:text-white flex items-center gap-1.5">
                    <span>{article.author.name}</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                    <FormattedText text={role} />
                  </div>
                </div>
              </div>

              {/* Featured Visual Banner */}
              <div className="relative rounded-2xl overflow-hidden aspect-[16/9] max-h-[380px] bg-neutral-100 dark:bg-neutral-800 shadow-md">
                <img
                  src={article.image}
                  alt={title}
                  className="w-full h-full object-cover object-top"
                />
                {article.externalUrl && (
                  <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md text-white text-[11px] font-medium tracking-wide flex items-center gap-2 shadow-lg border border-white/10">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{article.tag}</span>
                  </div>
                )}
              </div>

              {/* Article Lead / Intro Paragraphs */}
              <div className="space-y-4 text-base sm:text-lg text-neutral-700 dark:text-neutral-200 leading-relaxed border-b border-black/[0.06] dark:border-white/[0.08] pb-8">
                {content.intro.map((p, idx) => (
                  <p key={idx}>
                    <FormattedText text={p} />
                  </p>
                ))}
              </div>

              {/* Content Sections */}
              <div className="space-y-10">
                {content.sections.map((section, sIdx) => (
                  <div key={sIdx} className="space-y-4">
                    <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">
                      <FormattedText text={section.heading} />
                    </h2>

                    {section.paragraphs?.map((p, pIdx) => (
                      <p key={pIdx} className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                        <FormattedText text={p} />
                      </p>
                    ))}

                    {/* Bullet List */}
                    {section.bullets && (
                      <ul className="space-y-2.5 pt-2">
                        {section.bullets.map((b, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-3 text-sm text-neutral-600 dark:text-neutral-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 dark:bg-white mt-2 flex-shrink-0" />
                            <FormattedText text={b} />
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Step Cards */}
                    {section.steps && (
                      <div className="grid grid-cols-1 gap-3.5 pt-2">
                        {section.steps.map((st, stIdx) => (
                          <div
                            key={stIdx}
                            className="p-4 sm:p-5 rounded-2xl bg-neutral-50 dark:bg-[#181A22] border border-black/[0.05] dark:border-white/[0.06] flex items-start gap-4 transition-all"
                          >
                            <span className="text-base sm:text-lg font-bold text-neutral-400 dark:text-neutral-500 font-mono">
                              {st.number}
                            </span>
                            <div className="space-y-1">
                              <h3 className="text-sm sm:text-base font-semibold text-neutral-900 dark:text-white">
                                {st.title}
                              </h3>
                              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                                {st.desc}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Callout Box */}
                    {section.callout && (
                      <div className={`p-4 sm:p-5 rounded-2xl border ${
                        section.callout.type === 'official'
                          ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-500/30 text-emerald-900 dark:text-emerald-200'
                          : section.callout.type === 'tip'
                          ? 'bg-amber-50/70 dark:bg-amber-950/30 border-amber-500/30 text-amber-900 dark:text-amber-200'
                          : 'bg-blue-50/70 dark:bg-blue-950/30 border-blue-500/30 text-blue-900 dark:text-blue-200'
                      }`}>
                        <div className="flex items-center gap-2 mb-1.5 font-semibold text-sm">
                          {section.callout.type === 'official' && <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />}
                          {section.callout.type === 'tip' && <Lightbulb className="w-5 h-5 text-amber-600 dark:text-amber-400" />}
                          {section.callout.type === 'info' && <Info className="w-5 h-5 text-blue-600 dark:text-blue-400" />}
                          <span>{section.callout.title}</span>
                        </div>
                        <p className="text-xs sm:text-sm leading-relaxed opacity-90">
                          {section.callout.text}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Conclusion Section */}
              <div className="p-6 rounded-2xl bg-neutral-100 dark:bg-[#181A22] border border-black/[0.05] dark:border-white/[0.06] text-center space-y-3">
                <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 font-medium leading-relaxed">
                  "<FormattedText text={content.conclusion} />"
                </p>
                <div className="text-xs text-neutral-500 dark:text-neutral-400">
                  — Fauzi Bimo Nugroho
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-4 border-t border-black/[0.06] dark:border-white/[0.08]">
                {article.externalUrl ? (
                  <a
                    href={article.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto min-h-11 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-900 dark:text-white text-xs font-semibold transition-colors"
                  >
                    <span>{externalLabel || 'Buka Portal'}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </a>
                ) : (
                  <div className="text-xs text-neutral-400 dark:text-neutral-500 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" />
                    <span>Layanan Komunitas Warga</span>
                  </div>
                )}

                <div className="flex items-center gap-2.5">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleCtaClick}
                    className="w-full sm:w-auto min-h-11 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:bg-neutral-800 dark:hover:bg-neutral-200 text-xs font-semibold shadow-md transition-colors cursor-pointer"
                  >
                    <span>
                      {article.ctaAction === 'basketball'
                        ? (language === 'en' ? 'Confirm Basketball RSVP' : 'RSVP Basket Sekarang')
                        : (language === 'en' ? 'Book Direct Consultation' : 'Konsultasi Bersama Bimo')}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-white dark:text-neutral-900 shrink-0" />
                  </motion.button>
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
