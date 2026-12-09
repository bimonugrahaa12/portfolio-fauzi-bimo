import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ShieldCheck, Trophy } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { useApp } from '../context';
import {
  defaultAchievements,
  type AchievementCategory,
  type AchievementItem,
} from '../data/achievements';
import { AchievementDetailModal } from './AchievementModal';
import { FormattedText } from './FormattedText';
import { ParallaxLayer, ParallaxMedia } from './Parallax';

interface ShowcaseCardsProps {
  onSelectProject?: (title: string) => void;
}

export const ShowcaseCards: React.FC<ShowcaseCardsProps> = () => {
  const { language, t } = useApp();
  const [activeFilter, setActiveFilter] = useState<'all' | AchievementCategory>('all');
  const [selectedItem, setSelectedItem] = useState<AchievementItem | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ x: number; scrollLeft: number } | null>(null);
  const didDragRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  const { scrollXProgress } = useScroll({ container: trackRef });
  const imageSlideX = useTransform(scrollXProgress, [0, 1], ['14px', '-14px']);
  const progressBarScaleX = useTransform(scrollXProgress, [0, 1], [0.35, 1]);

  const filteredAchievements =
    activeFilter === 'all'
      ? defaultAchievements
      : defaultAchievements.filter((item) => item.category === activeFilter);

  const filterTabs: { key: 'all' | AchievementCategory; label: string }[] = [
    { key: 'all', label: t('achFilterAll') },
    { key: 'asn', label: t('achFilterAsn') },
    { key: 'basketball', label: t('achFilterBasket') },
  ];

  const syncScrollControls = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    syncScrollControls();
    const onResize = () => syncScrollControls();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [syncScrollControls, filteredAchievements.length]);

  useEffect(() => {
    const el = trackRef.current;
    if (el) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
      const timer = window.setTimeout(syncScrollControls, 200);
      return () => window.clearTimeout(timer);
    }
  }, [activeFilter, syncScrollControls]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: direction * step, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
  };

  const handleMousePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    didDragRef.current = false;
    dragStartRef.current = { x: e.clientX, scrollLeft: el.scrollLeft };
    setIsDragging(true);
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMove = (e: PointerEvent) => {
      const el = trackRef.current;
      const start = dragStartRef.current;
      if (!el || !start) return;
      const dx = e.clientX - start.x;
      if (Math.abs(dx) > 6) {
        didDragRef.current = true;
      }
      el.scrollLeft = start.scrollLeft - dx;
    };

    const handleUp = () => {
      dragStartRef.current = null;
      setIsDragging(false);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
    };
  }, [isDragging]);

  return (
    <section
      id="showcase"
      className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-black/[0.06] dark:border-white/[0.08] overflow-x-clip transition-colors"
    >
      {/* Header Row with Title and Filters */}
      <ParallaxLayer direction="up" desktopOnly>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 sm:mb-10 gap-5 sm:gap-6"
        >
          <div className="min-w-0 lg:flex-1 space-y-2.5">
            <span className="text-xs font-semibold tracking-wider uppercase text-neutral-400 dark:text-neutral-500">
              {t('achBadge')}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-neutral-900 dark:text-white font-display transition-colors">
              {t('achTitle')}
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 max-w-xl leading-relaxed">
              {t('achSubtitle')}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <div className="hidden lg:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 dark:bg-orange-400/10 border border-orange-500/20 text-[11px] font-medium text-orange-700 dark:text-orange-300">
                <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" aria-hidden="true" />
                <span>
                  {language === 'en'
                    ? 'Interactive 3×3 Hoop active here — hold click & release to shoot!'
                    : 'Mini-game FIBA 3×3 aktif di sini — tahan klik & lepas untuk tembak ke ring!'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event('open-hoop-leaderboard'))}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-[11px] font-semibold hover:opacity-90 active:scale-[0.97] transition-all cursor-pointer shadow-xs"
              >
                <Trophy className="w-3 h-3 text-amber-400 dark:text-orange-500" />
                <span>{language === 'en' ? 'Top Shooters Leaderboard' : 'Lihat Papan Peringkat'}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between lg:justify-end gap-3 shrink-0">
            {/* Filter Pills: wrap-safe rounded tray on mobile, single-row capsule on sm+ */}
            <div className="w-full sm:w-auto flex flex-wrap sm:flex-nowrap items-center gap-1 p-1.5 bg-neutral-100/80 dark:bg-[#181A22] rounded-2xl sm:rounded-full border border-black/[0.04] dark:border-white/[0.06] shrink-0">
              {filterTabs.map((tab) => (
                <motion.button
                  key={tab.key}
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`relative flex-1 sm:flex-initial min-h-10 sm:min-h-9 px-3 sm:px-3.5 py-2 rounded-xl sm:rounded-full text-xs font-medium whitespace-nowrap flex items-center justify-center transition-colors select-none cursor-pointer ${
                    activeFilter === tab.key
                      ? 'text-white dark:text-neutral-900'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                  }`}
                >
                  {activeFilter === tab.key && (
                    <motion.div
                      layoutId="active-ach-filter"
                      className="absolute inset-0 bg-neutral-900 dark:bg-white rounded-xl sm:rounded-full shadow-sm"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </motion.button>
              ))}
            </div>

            {/* Slider Prev / Next Controls (44x44px touch targets) */}
            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => scrollByCard(-1)}
                disabled={!canScrollLeft}
                aria-label={language === 'en' ? 'Slide left' : 'Geser ke kiri'}
                className="w-11 h-11 rounded-full bg-white dark:bg-[#14151B] border border-black/[0.08] dark:border-white/[0.1] text-neutral-800 dark:text-neutral-200 flex items-center justify-center shadow-xs hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => scrollByCard(1)}
                disabled={!canScrollRight}
                aria-label={language === 'en' ? 'Slide right' : 'Geser ke kanan'}
                className="w-11 h-11 rounded-full bg-white dark:bg-[#14151B] border border-black/[0.08] dark:border-white/[0.1] text-neutral-800 dark:text-neutral-200 flex items-center justify-center shadow-xs hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </ParallaxLayer>

      {/* Horizontally Swipeable / Draggable Showcase Rail with Compositor Parallax */}
      <div
        ref={trackRef}
        onScroll={syncScrollControls}
        onPointerDown={handleMousePointerDown}
        className={`flex gap-5 sm:gap-6 lg:gap-7 overflow-x-auto pb-4 no-scrollbar select-none ${
          isDragging
            ? 'cursor-grabbing'
            : 'snap-x snap-mandatory scroll-smooth cursor-grab'
        }`}
      >
        <AnimatePresence mode="popLayout">
          {filteredAchievements.map((item) => {
            const title = language === 'en' ? item.title.en : item.title.id;
            const subtitle = language === 'en' ? item.subtitle.en : item.subtitle.id;
            const badge = language === 'en' ? item.badge.en : item.badge.id;
            const issuer = language === 'en' ? item.issuer.en : item.issuer.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedItem(item);
                    setDetailOpen(true);
                  }
                }}
                onClick={() => {
                  if (didDragRef.current) {
                    didDragRef.current = false;
                    return;
                  }
                  setSelectedItem(item);
                  setDetailOpen(true);
                }}
                className="w-[84vw] sm:w-[400px] lg:w-[465px] shrink-0 snap-start group cursor-pointer rounded-3xl overflow-clip flex flex-col justify-between p-4 sm:p-5 transition-shadow duration-300 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] dark:shadow-none hover:shadow-2xl dark:hover:shadow-[0_4px_30px_rgba(0,0,0,0.5)] bg-white dark:bg-[#14151B] border border-black/[0.05] dark:border-white/[0.08]"
              >
                <div>
                  {/* Visual Container with Dual CSS Vertical + Drag Horizontal Parallax */}
                  <div className={`relative rounded-2xl overflow-clip aspect-[4/3] ${item.bgColor} mb-4 flex items-center justify-center p-2.5 sm:p-3 transition-colors`}>
                    <div className="w-full h-full rounded-xl overflow-clip">
                      <ParallaxMedia>
                        <motion.div
                          style={shouldReduceMotion ? undefined : { x: imageSlideX }}
                          className="w-full h-full"
                        >
                          <img
                            src={item.image}
                            alt={title}
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                            className="w-full h-full object-cover transition-transform duration-500 sm:group-hover:scale-105 select-none"
                          />
                        </motion.div>
                      </ParallaxMedia>
                    </div>

                    {/* Category Badge (solid dark surface avoids expensive mobile backdrop-blur per scroll frame) */}
                    <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 max-w-[calc(100%-2rem)] px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-black/80 text-white text-[10px] sm:text-[11px] font-medium tracking-wide flex items-center gap-1.5 shadow-lg border border-white/10 z-10">
                      {item.category === 'asn' ? (
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      ) : (
                        <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      )}
                      <span className="truncate">{badge}</span>
                    </div>

                    {/* Floating circular action button (↗) */}
                    <div className="absolute bottom-3.5 right-3.5 sm:bottom-4 sm:right-4 w-11 h-11 rounded-full bg-[#111111]/90 dark:bg-white/90 text-white dark:text-black flex items-center justify-center shadow-md transition-transform duration-200 group-hover:scale-105 z-10">
                      <ArrowUpRight className="w-5 h-5 text-white dark:text-black" />
                    </div>
                  </div>

                  {/* Card Meta & Description */}
                  <div className="px-1 pt-1 pb-2 space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-neutral-400 dark:text-neutral-500">
                      <span className="truncate">{issuer}</span>
                      <span className="whitespace-nowrap shrink-0">{item.year}</span>
                    </div>
                    <h3 className="text-sm sm:text-base font-semibold text-neutral-900 dark:text-white group-hover:text-black dark:group-hover:text-white transition-colors leading-snug">
                      <FormattedText text={title} />
                    </h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                      <FormattedText text={subtitle} />
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Bottom Swipe Affordance Bar + Mobile Arrows */}
      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="h-1 flex-1 max-w-xs rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
            <motion.div
              style={shouldReduceMotion ? { scaleX: 1, transformOrigin: '0%' } : { scaleX: progressBarScaleX, transformOrigin: '0%' }}
              className="h-full w-full bg-neutral-900 dark:bg-white rounded-full"
            />
          </div>
          <span className="text-[11px] text-neutral-500 dark:text-neutral-400 font-medium whitespace-nowrap">
            {language === 'en' ? 'Drag or swipe cards' : 'Geser kartu kanan-kiri'}
          </span>
        </div>

        <div className="flex sm:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!canScrollLeft}
            aria-label={language === 'en' ? 'Slide left' : 'Geser ke kiri'}
            className="w-11 h-11 rounded-full bg-white dark:bg-[#14151B] border border-black/[0.08] dark:border-white/[0.1] text-neutral-800 dark:text-neutral-200 flex items-center justify-center shadow-xs disabled:opacity-35 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!canScrollRight}
            aria-label={language === 'en' ? 'Slide right' : 'Geser ke kanan'}
            className="w-11 h-11 rounded-full bg-white dark:bg-[#14151B] border border-black/[0.08] dark:border-white/[0.1] text-neutral-800 dark:text-neutral-200 flex items-center justify-center shadow-xs disabled:opacity-35 transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Modal for viewing ASN/Basketball achievement details */}
      <AchievementDetailModal
        achievement={selectedItem}
        isOpen={detailOpen}
        onClose={() => setDetailOpen(false)}
      />
    </section>
  );
};
