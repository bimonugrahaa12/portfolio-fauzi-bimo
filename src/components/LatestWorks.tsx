import React, { useState } from 'react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context';
import { worksDetailData, type WorkDetailData } from '../data/works';
import { WorkDetailModal } from './WorkDetailModal';
import { FormattedText } from './FormattedText';
import { ParallaxLayer, ParallaxMedia } from './Parallax';

interface LatestWorksProps {
  onOpenBooking?: (type?: 'consultation' | 'basketball') => void;
}

export const LatestWorks: React.FC<LatestWorksProps> = ({ onOpenBooking }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedWork, setSelectedWork] = useState<WorkDetailData | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const { language, t } = useApp();

  const filterTabs = [
    { key: 'All', label: t('worksFilterAll') },
    { key: 'Perizinan & Digital', label: t('worksFilterLicensing') },
    { key: 'Investasi Daerah', label: t('worksFilterInvest') },
    { key: 'Komunitas Olahraga', label: t('worksFilterSports') },
  ];

  const handleWorkClick = (work: WorkDetailData) => {
    setSelectedWork(work);
    setDetailOpen(true);
  };

  const filteredProjects = activeFilter === 'All' 
    ? worksDetailData 
    : worksDetailData.filter((p) => p.category === activeFilter);

  return (
    <section id="works" className="py-14 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-black/[0.06] dark:border-white/[0.08] overflow-x-clip transition-colors">
      {/* Header with Title and Category Filters */}
      <ParallaxLayer offset={-22} desktopOnly>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 sm:mb-12 gap-5 sm:gap-6"
        >
        <div className="space-y-2.5 sm:space-y-3">
          <span className="text-xs font-semibold tracking-wider uppercase text-neutral-400 dark:text-neutral-500">
            {t('worksBadge')}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-neutral-900 dark:text-white font-display transition-colors">
            {t('worksTitle')}
          </h2>
        </div>

        {/* Filter Tabs with rounded-2xl tray on mobile, rounded-full on sm+ */}
        <div className="w-full lg:w-auto flex flex-wrap items-center gap-1.5 p-1.5 bg-neutral-100/80 dark:bg-[#181A22] rounded-2xl sm:rounded-full border border-black/[0.04] dark:border-white/[0.06]">
          {filterTabs.map((tab) => (
            <motion.button
              key={tab.key}
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setActiveFilter(tab.key)}
              className={`relative flex-1 sm:flex-initial min-h-11 sm:min-h-9 px-3.5 sm:px-4 py-2 rounded-xl sm:rounded-full text-xs font-medium whitespace-nowrap flex items-center justify-center transition-colors cursor-pointer ${
                activeFilter === tab.key 
                  ? 'text-white dark:text-neutral-900' 
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
              }`}
            >
              {activeFilter === tab.key && (
                <motion.div
                  layoutId="active-work-filter"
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

      {/* Responsive Grid: 1 col mobile, 2 col tablet, 3 col desktop */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((work) => {
            const title = language === 'en' ? work.title.en : work.title.id;
            const shortDesc = language === 'en' ? work.shortDesc.en : work.shortDesc.id;

            return (
              <motion.div
                layout
                key={work.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -5, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleWorkClick(work);
                  }
                }}
                onClick={() => handleWorkClick(work)}
                className="group cursor-pointer rounded-3xl overflow-hidden bg-white dark:bg-[#14151B] border border-black/[0.06] dark:border-white/[0.08] p-4 sm:p-5 flex flex-col justify-between shadow-[0_4px_24px_-4px_rgba(0,0,0,0.03)] dark:shadow-none hover:shadow-2xl dark:hover:shadow-[0_4px_30px_rgba(0,0,0,0.5)] transition-shadow duration-300"
              >
                <div>
                  {/* Visual Header */}
                  <div className={`relative rounded-2xl overflow-hidden aspect-[4/3] ${work.bgTone} mb-4 sm:mb-5 flex items-center justify-center p-2.5 sm:p-3 transition-colors`}>
                    <div className="w-full h-full rounded-xl overflow-hidden">
                      <ParallaxMedia distance={30} scale={1.22}>
                        <img
                          src={work.image}
                          alt={title}
                          loading="lazy"
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                      </ParallaxMedia>
                    </div>

                    {/* Verified Domain Badge if present */}
                    {work.externalUrl && (
                      <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 max-w-[calc(100%-2rem)] px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-black/75 backdrop-blur-md text-white text-[10px] sm:text-[11px] font-medium tracking-wide flex items-center gap-1.5 shadow-lg border border-white/10 z-10">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                        <span className="truncate">{work.tag}</span>
                      </div>
                    )}

                    {/* Circular Action Button bottom-right on cards for clean subject visibility */}
                    <motion.div
                      whileHover={{ scale: 1.12, rotate: 45 }}
                      whileTap={{ scale: 0.9 }}
                      className="absolute bottom-3.5 right-3.5 sm:bottom-4 sm:right-4 w-11 h-11 rounded-full bg-[#111111]/90 dark:bg-white/90 text-white dark:text-black flex items-center justify-center backdrop-blur-sm shadow-md transition-colors group-hover:bg-[#000000] dark:group-hover:bg-white z-10"
                    >
                      <ArrowUpRight className="w-5 h-5 text-white dark:text-black" />
                    </motion.div>
                  </div>

                  {/* Title & Full Readable Info (no truncation) */}
                  <div className="px-1 space-y-2">
                    <div className="flex items-center justify-between text-xs text-neutral-400 dark:text-neutral-500">
                      <span>{work.tag}</span>
                      <span>{work.year}</span>
                    </div>
                    <h3 className="text-base font-semibold text-neutral-900 dark:text-white group-hover:text-black dark:group-hover:text-white transition-colors">
                      <FormattedText text={title} />
                    </h3>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      <FormattedText text={shortDesc} />
                    </p>
                  </div>
                </div>

                {/* Explicit Detail Action Footer */}
                <div className="pt-4 mt-4 border-t border-black/[0.04] dark:border-white/[0.06] flex items-center justify-between text-xs font-medium text-neutral-800 dark:text-neutral-200 px-1">
                  <span className="flex items-center gap-1.5 font-semibold group-hover:text-black dark:group-hover:text-white transition-colors">
                    <FileText className="w-3.5 h-3.5 text-neutral-400 group-hover:text-black dark:group-hover:text-white transition-colors" />
                    <span>{t('worksReadDetail')}</span>
                  </span>
                  <span className="w-7 h-7 rounded-full bg-neutral-100 dark:bg-neutral-800 group-hover:bg-[#111111] dark:group-hover:bg-white text-neutral-800 dark:text-neutral-200 group-hover:text-white dark:group-hover:text-black flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Interactive Work Description & Links Modal */}
      <WorkDetailModal
        work={selectedWork}
        isOpen={detailOpen}
        onClose={() => setDetailOpen(false)}
        onOpenBooking={onOpenBooking}
      />
    </section>
  );
};
