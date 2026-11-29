import React, { useState } from 'react';
import { ArrowUpRight, Trophy, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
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

  const filteredAchievements =
    activeFilter === 'all'
      ? defaultAchievements
      : defaultAchievements.filter((item) => item.category === activeFilter);

  const filterTabs: { key: 'all' | AchievementCategory; label: string }[] = [
    { key: 'all', label: t('achFilterAll') },
    { key: 'asn', label: t('achFilterAsn') },
    { key: 'basketball', label: t('achFilterBasket') },
  ];

  return (
    <section id="showcase" className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-black/[0.06] dark:border-white/[0.08] overflow-x-clip transition-colors">
      {/* Header Row with Title and Filters */}
      <ParallaxLayer offset={-12} desktopOnly>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 sm:mb-10 gap-5 sm:gap-6"
        >
        <div className="space-y-2.5">
          <span className="text-xs font-semibold tracking-wider uppercase text-neutral-400 dark:text-neutral-500">
            {t('achBadge')}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-neutral-900 dark:text-white font-display transition-colors">
            {t('achTitle')}
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 max-w-xl leading-relaxed">
            {t('achSubtitle')}
          </p>
        </div>

        {/* Filter Pills (rounded-2xl tray on mobile, rounded-full on sm+) */}
        <div className="w-full lg:w-auto flex flex-wrap items-center gap-1.5 p-1.5 bg-neutral-100/80 dark:bg-[#181A22] rounded-2xl sm:rounded-full border border-black/[0.04] dark:border-white/[0.06]">
          {filterTabs.map((tab) => (
            <motion.button
              key={tab.key}
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setActiveFilter(tab.key)}
              className={`relative flex-1 sm:flex-initial min-h-11 sm:min-h-9 px-3.5 py-2 rounded-xl sm:rounded-full text-xs font-medium whitespace-nowrap flex items-center justify-center transition-colors cursor-pointer ${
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
        </motion.div>
      </ParallaxLayer>

      {/* Achievements Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
        <AnimatePresence mode="popLayout">
          {filteredAchievements.map((item, idx) => {
            const title = language === 'en' ? item.title.en : item.title.id;
            const subtitle = language === 'en' ? item.subtitle.en : item.subtitle.id;
            const badge = language === 'en' ? item.badge.en : item.badge.id;
            const issuer = language === 'en' ? item.issuer.en : item.issuer.id;

            return (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -5, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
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
                  setSelectedItem(item);
                  setDetailOpen(true);
                }}
                className="group cursor-pointer rounded-3xl overflow-hidden flex flex-col justify-between p-4 sm:p-5 transition-shadow duration-300 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] dark:shadow-none hover:shadow-2xl dark:hover:shadow-[0_4px_30px_rgba(0,0,0,0.5)] bg-white dark:bg-[#14151B] border border-black/[0.05] dark:border-white/[0.08]"
              >
                <div>
                  {/* Visual Container */}
                  <div className={`relative rounded-2xl overflow-hidden aspect-[4/3] ${item.bgColor} mb-4 flex items-center justify-center p-2.5 sm:p-3 transition-colors`}>
                    <div className="w-full h-full rounded-xl overflow-hidden">
                      <ParallaxMedia distance={14} scale={1.12}>
                        <img
                          src={item.image}
                          alt={title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </ParallaxMedia>
                    </div>

                    {/* Category Badge */}
                    <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 max-w-[calc(100%-2rem)] px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-black/75 backdrop-blur-md text-white text-[10px] sm:text-[11px] font-medium tracking-wide flex items-center gap-1.5 shadow-lg border border-white/10 z-10">
                      {item.category === 'asn' ? (
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      ) : (
                        <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      )}
                      <span className="truncate">{badge}</span>
                    </div>

                    {/* Floating circular action button (↗) cleanly placed bottom-right */}
                    <motion.div
                      whileHover={{ scale: 1.12, rotate: 45 }}
                      whileTap={{ scale: 0.9 }}
                      className="absolute bottom-3.5 right-3.5 sm:bottom-4 sm:right-4 w-11 h-11 rounded-full bg-[#111111]/90 dark:bg-white/90 text-white dark:text-black flex items-center justify-center backdrop-blur-sm shadow-md transition-colors group-hover:bg-[#000000] dark:group-hover:bg-white z-10"
                    >
                      <ArrowUpRight className="w-5 h-5 text-white dark:text-black" />
                    </motion.div>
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
      </motion.div>

      {/* Modal for viewing ASN/Basketball achievement details */}
      <AchievementDetailModal
        achievement={selectedItem}
        isOpen={detailOpen}
        onClose={() => setDetailOpen(false)}
      />
    </section>
  );
};
