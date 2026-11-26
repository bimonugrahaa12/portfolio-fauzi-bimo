import React, { useState } from 'react';
import { ArrowUpRight, Plus, Trophy, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context';
import {
  defaultAchievements,
  type AchievementCategory,
  type AchievementItem,
} from '../data/achievements';
import { AchievementDetailModal, AddAchievementModal } from './AchievementModal';
import { FormattedText } from './FormattedText';

const STORAGE_KEY = 'bimo_achievements_v1';

interface ShowcaseCardsProps {
  onSelectProject?: (title: string) => void;
}

export const ShowcaseCards: React.FC<ShowcaseCardsProps> = () => {
  const { language, t } = useApp();
  const [activeFilter, setActiveFilter] = useState<'all' | AchievementCategory>('all');
  const [customAchievements, setCustomAchievements] = useState<AchievementItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as AchievementItem[]) : [];
    } catch {
      return [];
    }
  });
  const [selectedItem, setSelectedItem] = useState<AchievementItem | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);

  const allAchievements = [...defaultAchievements, ...customAchievements];

  const filteredAchievements =
    activeFilter === 'all'
      ? allAchievements
      : allAchievements.filter((item) => item.category === activeFilter);

  const handleAddAchievement = (newItem: AchievementItem) => {
    const updated = [...customAchievements, newItem];
    setCustomAchievements(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors cleanly
    }
  };

  const handleDeleteCustom = (id: string) => {
    const updated = customAchievements.filter((item) => item.id !== id);
    setCustomAchievements(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors cleanly
    }
  };

  const filterTabs: { key: 'all' | AchievementCategory; label: string }[] = [
    { key: 'all', label: t('achFilterAll') },
    { key: 'asn', label: t('achFilterAsn') },
    { key: 'basketball', label: t('achFilterBasket') },
  ];

  return (
    <section id="showcase" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-black/[0.06] dark:border-white/[0.08] transition-colors">
      {/* Header Row with Title, Filters, and Add Achievement Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6"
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

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-neutral-100/70 dark:bg-[#181A22] rounded-full border border-black/[0.04] dark:border-white/[0.06]">
            {filterTabs.map((tab) => (
              <motion.button
                key={tab.key}
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveFilter(tab.key)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  activeFilter === tab.key
                    ? 'text-white dark:text-neutral-900'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                }`}
              >
                {activeFilter === tab.key && (
                  <motion.div
                    layoutId="active-ach-filter"
                    className="absolute inset-0 bg-neutral-900 dark:bg-white rounded-full shadow-sm"
                    transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </motion.button>
            ))}
          </div>

          {/* Add Achievement Button */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setAddOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white dark:bg-[#14151B] border border-neutral-300 dark:border-white/15 text-neutral-900 dark:text-white hover:bg-neutral-50 dark:hover:bg-neutral-800 text-xs font-semibold shadow-xs whitespace-nowrap transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t('achAddBtn')}</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Achievements Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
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
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setSelectedItem(item);
                  setDetailOpen(true);
                }}
                className="group cursor-pointer rounded-3xl overflow-hidden flex flex-col justify-between p-4 sm:p-5 transition-all duration-300 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] dark:shadow-none hover:shadow-2xl dark:hover:shadow-[0_4px_30px_rgba(0,0,0,0.5)] bg-white dark:bg-[#14151B] border border-black/[0.05] dark:border-white/[0.08]"
              >
                <div>
                  {/* Visual Container */}
                  <div className={`relative rounded-2xl overflow-hidden aspect-[4/3] ${item.bgColor} mb-4 flex items-center justify-center p-3 transition-colors`}>
                    <img
                      src={item.image}
                      alt={title}
                      className="w-full h-full object-cover rounded-xl transition-transform duration-700 group-hover:scale-108"
                    />

                    {/* Category Badge */}
                    <div className="absolute top-5 left-5 px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md text-white text-[11px] font-medium tracking-wide flex items-center gap-1.5 shadow-lg border border-white/10 z-10 whitespace-nowrap">
                      {item.category === 'asn' ? (
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      ) : (
                        <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      )}
                      <span>{badge}</span>
                    </div>

                    {/* Floating circular action button (↗) */}
                    <motion.div
                      whileHover={{ scale: 1.15, rotate: 45 }}
                      whileTap={{ scale: 0.9 }}
                      className={`absolute ${
                        idx === 1
                          ? 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'
                          : 'bottom-4 right-4'
                      } w-11 h-11 rounded-full bg-[#111111]/90 dark:bg-white/90 text-white dark:text-black flex items-center justify-center backdrop-blur-sm shadow-md transition-colors group-hover:bg-[#000000] dark:group-hover:bg-white z-10`}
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
                      {title}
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

      {/* Modals for viewing details and adding new ASN/Basketball achievements */}
      <AchievementDetailModal
        achievement={selectedItem}
        isOpen={detailOpen}
        onClose={() => setDetailOpen(false)}
        onDeleteCustom={handleDeleteCustom}
      />

      <AddAchievementModal
        isOpen={addOpen}
        onClose={() => setAddOpen(false)}
        onAdd={handleAddAchievement}
      />
    </section>
  );
};
