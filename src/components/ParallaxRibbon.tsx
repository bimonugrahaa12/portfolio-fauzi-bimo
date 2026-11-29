import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { useApp } from '../context';
import { FormattedText } from './FormattedText';

/**
 * Scroll-scrubbed dual horizontal parallax ribbon: scrolling vertically glides
 * the upper and lower tracks cleanly in opposing horizontal directions.
 */
export const ParallaxRibbon: React.FC = () => {
  const { language } = useApp();
  const trackRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.2,
  });

  const topRowX = useTransform(smooth, [0, 1], ['2%', '-28%']);
  const bottomRowX = useTransform(smooth, [0, 1], ['-28%', '2%']);

  const topItems =
    language === 'en'
      ? [
          'UP PMPTSP Kelurahan Bintaro',
          'JAKEVO Official Permits',
          'NIB OSS-RBA Fee-Free',
          'South Jakarta Investment',
          'Zero Illegal Fees',
          'UP PMPTSP Kelurahan Bintaro',
          'JAKEVO Official Permits',
          'NIB OSS-RBA Fee-Free',
        ]
      : [
          'UP PMPTSP Kelurahan Bintaro',
          'Perizinan Resmi JAKEVO',
          'Penerbitan NIB OSS-RBA',
          'Fasilitasi Investasi Daerah',
          'Layanan Publik Zero Pungli',
          'UP PMPTSP Kelurahan Bintaro',
          'Perizinan Resmi JAKEVO',
          'Penerbitan NIB OSS-RBA',
        ];

  const bottomItems =
    language === 'en'
      ? [
          'Registered FIBA 3x3 Athlete',
          'MI FAMILIA INA',
          'KONCOKU INA',
          'Chairman of Mi Familia',
          'Basket Rabu Bahagia',
          'The Forum Sports Hub Bintaro',
          'Registered FIBA 3x3 Athlete',
          'Basket Rabu Bahagia',
        ]
      : [
          'Atlet Terdaftar FIBA 3x3',
          'MI FAMILIA INA',
          'KONCOKU INA',
          'Ketua Komunitas Mi Familia',
          'Basket Rabu Bahagia',
          'The Forum Sports Hub Bintaro',
          'Atlet Terdaftar FIBA 3x3',
          'Basket Rabu Bahagia',
        ];

  return (
    <section
      ref={trackRef}
      aria-label={language === 'en' ? 'Highlights Parallax Ticker' : 'Sorotan Dedikasi'}
      className="py-6 sm:py-8 border-y border-black/[0.06] dark:border-white/[0.08] bg-white/60 dark:bg-[#0D0E12]/80 overflow-hidden select-none transition-colors"
    >
      <div className="space-y-3 sm:space-y-3.5">
        <motion.div
          style={shouldReduceMotion ? undefined : { x: topRowX }}
          className="flex items-center gap-4 sm:gap-6 whitespace-nowrap w-max"
        >
          {topItems.map((label, idx) => (
            <div key={`top-${idx}`} className="flex items-center gap-4 sm:gap-6">
              <span className="text-base sm:text-xl md:text-2xl font-display font-medium tracking-tight text-neutral-900 dark:text-neutral-100">
                {label}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-300 dark:bg-neutral-700 shrink-0" aria-hidden="true" />
            </div>
          ))}
        </motion.div>

        <motion.div
          style={shouldReduceMotion ? undefined : { x: bottomRowX }}
          className="flex items-center gap-4 sm:gap-6 whitespace-nowrap w-max"
        >
          {bottomItems.map((label, idx) => (
            <div key={`bot-${idx}`} className="flex items-center gap-4 sm:gap-6">
              <span className="text-sm sm:text-lg md:text-xl font-display tracking-tight text-neutral-500 dark:text-neutral-400">
                <FormattedText text={label} />
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/70 shrink-0" aria-hidden="true" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
