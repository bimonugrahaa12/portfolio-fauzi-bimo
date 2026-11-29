import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context';
import { FormattedText } from './FormattedText';
import { ParallaxLayer, ParallaxMedia } from './Parallax';

interface JourneyTimelineProps {
  onOpenBooking: (type?: 'consultation' | 'basketball') => void;
}

export const JourneyTimeline: React.FC<JourneyTimelineProps> = ({ onOpenBooking }) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(3);
  const { language, t } = useApp();

  const experiences = [
    {
      company: 'UP PMPTSP Kelurahan Bintaro, Jakarta Selatan',
      period: t('journeyRow1Period'),
      role: t('journeyRow1Role'),
      tags: ['UP PMPTSP', 'JAKEVO & OSS-RBA'],
      details: t('journeyRow1Desc'),
    },
    {
      company: 'DPMPTSP Provinsi DKI Jakarta',
      period: t('journeyRow2Period'),
      role: t('journeyRow2Role'),
      tags: ['DPMPTSP', 'Pemprov DKI Jakarta'],
      details: t('journeyRow2Desc'),
    },
    {
      company: t('journeyRow3Title'),
      period: t('journeyRow3Period'),
      role: t('journeyRow3Role'),
      tags: ['FIBA 3x3', 'Kapolri Cup', 'Mandiri SSS 3x3'],
      externalUrl: 'https://play.fiba3x3.com',
      details: t('journeyRow3Desc'),
    },
    {
      company: t('journeyRow4Title'),
      period: '2022 — Sekarang',
      role: t('journeyRow4Role'),
      tags: ['The Forum Bintaro', 'Event & Liga'],
      isFeatured: true,
      images: [
        '/images/basket-court.jpg',
        '/images/fiba-3x3-match.jpg',
        '/images/basket-hoop.jpg',
      ],
      details: t('journeyRow4Desc'),
    },
    {
      company: t('journeyRow5Title'),
      period: t('journeyRow5Period'),
      role: t('journeyRow5Role'),
      tags: ['UMKM Bintaro', 'Legalitas NIB'],
      details: t('journeyRow5Desc'),
    },
    {
      company: t('journeyRow6Title'),
      period: t('journeyRow6Period'),
      role: t('journeyRow6Role'),
      tags: ['OSIS SMPN 10 Depok', 'Kesegaran Jasmani'],
      details: t('journeyRow6Desc'),
    },
  ];

  return (
    <section id="journey" className="py-14 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-black/[0.06] dark:border-white/[0.08] overflow-x-clip transition-colors">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">
        
        {/* Left Column: Pinned on desktop while timeline cards glide past */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 lg:sticky lg:top-28 space-y-5 sm:space-y-6"
        >
          <div className="space-y-2.5 sm:space-y-3">
            <span className="text-xs font-semibold tracking-wider uppercase text-neutral-400 dark:text-neutral-500">
              {t('journeyBadge')}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-neutral-900 dark:text-white font-display transition-colors">
              {t('journeyTitle')}
            </h2>
          </div>

          <p className="text-[15px] sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed transition-colors">
            {t('journeyDesc')}
          </p>

          <div className="pt-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onOpenBooking('consultation')}
              className="group w-full sm:w-auto min-h-11 inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-white dark:bg-[#14151B] border border-neutral-300 dark:border-white/10 text-neutral-900 dark:text-white hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors text-xs sm:text-sm font-medium shadow-xs cursor-pointer"
            >
              <span>{t('journeyDownload')}</span>
              <ArrowUpRight className="w-4 h-4 text-neutral-700 dark:text-neutral-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
            </motion.button>
          </div>
        </motion.div>

        {/* Right Column: Timeline Rows with smooth desktop depth */}
        <ParallaxLayer offset={-20} desktopOnly className="lg:col-span-7">
          <div className="space-y-3.5 sm:space-y-4">
          {experiences.map((exp, idx) => {
            const isExpanded = expandedIndex === idx;

            if (exp.isFeatured) {
              return (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.06 }}
                  className="rounded-3xl bg-neutral-100/90 dark:bg-[#181A22] border border-black/[0.06] dark:border-white/[0.08] p-4 sm:p-6 space-y-4 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-2.5">
                    <div className="min-w-0 flex-1">
                      <h3 className="text-base font-semibold text-neutral-900 dark:text-white leading-snug">
                        <FormattedText text={exp.company} />
                      </h3>
                      <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 leading-relaxed">
                        <FormattedText text={exp.role} /> · {exp.period}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center xl:justify-end gap-1.5 shrink-0">
                      {exp.tags.map((tTag) => (
                        <span
                          key={tTag}
                          className="whitespace-nowrap text-[11px] font-medium px-3 py-1 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-black"
                        >
                          {tTag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* 3 Photos Strip: swipeable on mobile, 3-col grid on sm+, opposing scroll parallax */}
                  <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3 sm:grid sm:grid-cols-3 sm:gap-2.5 pt-1">
                    {exp.images?.map((imgUrl, i) => (
                      <motion.div
                        key={i}
                        whileHover={{ scale: 1.04 }}
                        className="w-[68vw] sm:w-auto shrink-0 snap-center aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden bg-neutral-200 dark:bg-neutral-800 shadow-inner"
                      >
                        <ParallaxMedia distance={i === 1 ? -24 : 24} scale={1.22}>
                          <img
                            src={imgUrl}
                            alt="Basket Rabu Bahagia - The Forum Sports Hub Bintaro"
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                          />
                        </ParallaxMedia>
                      </motion.div>
                    ))}
                  </div>

                  {/* Description & Responsive Action */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-2 gap-3.5 sm:gap-4">
                    <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-lg">
                      <FormattedText text={exp.details} />
                    </p>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => onOpenBooking('basketball')}
                      className="w-full sm:w-11 min-h-11 sm:h-11 px-4 sm:px-0 rounded-full bg-[#111111] dark:bg-white text-white dark:text-black flex items-center justify-center gap-2 shrink-0 shadow-md hover:bg-black dark:hover:bg-neutral-100 transition-colors text-xs font-semibold cursor-pointer"
                      aria-label={language === 'en' ? 'Open basketball schedule and RSVP' : 'Buka jadwal dan RSVP basket'}
                      title="Lihat detail komunitas"
                    >
                      <span className="sm:hidden">
                        {language === 'en' ? 'Open Schedule & RSVP' : 'Buka Jadwal & RSVP'}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-white dark:text-black shrink-0" />
                    </motion.button>
                  </div>
                </motion.div>
              );
            }

            return (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                role="button"
                tabIndex={0}
                aria-expanded={isExpanded}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setExpandedIndex(isExpanded ? null : idx);
                  }
                }}
                onClick={() => setExpandedIndex(isExpanded ? null : idx)}
                className="cursor-pointer rounded-2xl p-4 sm:p-5 border border-black/[0.05] dark:border-white/[0.08] bg-white dark:bg-[#14151B] hover:bg-neutral-50/80 dark:hover:bg-neutral-800/50 transition-colors shadow-[0_2px_12px_rgba(0,0,0,0.02)] hover:shadow-md"
              >
                <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-2.5">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm sm:text-base font-semibold text-neutral-900 dark:text-white leading-snug">
                      <FormattedText text={exp.company} />
                    </h3>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 leading-relaxed">
                      <span className="font-medium text-neutral-600 dark:text-neutral-300">{exp.period}</span>
                      <span className="mx-1.5">·</span>
                      <FormattedText text={exp.role} />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center xl:justify-end gap-1.5 shrink-0">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="whitespace-nowrap text-[11px] font-medium px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 border border-black/[0.04] dark:border-white/[0.06]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Animated Accordion Expansion with AnimatePresence */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-3 mt-3 border-t border-black/[0.04] dark:border-white/[0.06] space-y-2.5">
                        <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                          <FormattedText text={exp.details} />
                        </p>
                        {exp.externalUrl && (
                          <a
                            href={exp.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-neutral-900 dark:text-white hover:underline"
                          >
                            <span>
                              {language === 'en'
                                ? 'View Official FIBA 3x3 Platform (play.fiba3x3.com)'
                                : 'Lihat Profil Resmi di FIBA 3x3 (play.fiba3x3.com)'}
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
          </div>
        </ParallaxLayer>
      </div>
    </section>
  );
};
