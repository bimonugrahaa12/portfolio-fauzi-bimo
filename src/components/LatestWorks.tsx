import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context';

interface LatestWorksProps {
  onOpenBooking?: (type?: 'consultation' | 'basketball') => void;
}

interface WorkItem {
  id: string;
  title: string;
  year: string;
  category: string;
  description: string;
  image: string;
  tag: string;
  bgTone: string;
  url?: string;
}

export const LatestWorks: React.FC<LatestWorksProps> = ({ onOpenBooking }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const { t } = useApp();

  const filterTabs = [
    { key: 'All', label: t('worksFilterAll') },
    { key: 'Perizinan & Digital', label: t('worksFilterLicensing') },
    { key: 'Investasi Daerah', label: t('worksFilterInvest') },
    { key: 'Komunitas Olahraga', label: t('worksFilterSports') },
  ];

  const projects: WorkItem[] = [
    {
      id: 'work-1',
      title: t('worksItem1Title'),
      year: '2024',
      category: 'Perizinan & Digital',
      description: t('worksItem1Desc'),
      image: '/images/jakevo-portal.jpg',
      tag: 'jakevo.jakarta.go.id',
      bgTone: 'bg-[#E5ECEC] dark:bg-[#1A2222]',
      url: 'https://jakevo.jakarta.go.id',
    },
    {
      id: 'work-2',
      title: t('worksItem2Title'),
      year: '2024',
      category: 'Investasi Daerah',
      description: t('worksItem2Desc'),
      image: '/images/oss-portal.jpg',
      tag: 'oss.go.id',
      bgTone: 'bg-[#F3EFE6] dark:bg-[#25221B]',
      url: 'https://oss.go.id',
    },
    {
      id: 'work-3',
      title: t('worksItem3Title'),
      year: '2025',
      category: 'Komunitas Olahraga',
      description: t('worksItem3Desc'),
      image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=700',
      tag: 'FIBA 3x3 & The Forum Bintaro',
      bgTone: 'bg-[#ECE8F0] dark:bg-[#221D28]',
    },
  ];

  const handleWorkClick = (work: WorkItem) => {
    if (work.url) {
      window.open(work.url, '_blank', 'noopener,noreferrer');
    } else if (work.id === 'work-3') {
      onOpenBooking?.('basketball');
    } else {
      onOpenBooking?.('consultation');
    }
  };

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="works" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-black/[0.06] dark:border-white/[0.08] transition-colors">
      {/* Header with Title and Category Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
      >
        <div className="space-y-3">
          <span className="text-xs font-semibold tracking-wider uppercase text-neutral-400 dark:text-neutral-500">
            {t('worksBadge')}
          </span>
          <h2 className="text-4xl sm:text-5xl font-normal tracking-tight text-neutral-900 dark:text-white font-display transition-colors">
            {t('worksTitle')}
          </h2>
        </div>

        {/* Filter Tabs with Shared Layout Pill Animation */}
        <div className="flex flex-wrap items-center gap-2 p-1 bg-neutral-100/70 dark:bg-[#181A22] rounded-full border border-black/[0.04] dark:border-white/[0.06]">
          {filterTabs.map((tab) => (
            <motion.button
              key={tab.key}
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setActiveFilter(tab.key)}
              className={`relative px-4 py-2 rounded-full text-xs font-medium transition-colors ${
                activeFilter === tab.key 
                  ? 'text-white dark:text-neutral-900' 
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
              }`}
            >
              {activeFilter === tab.key && (
                <motion.div
                  layoutId="active-work-filter"
                  className="absolute inset-0 bg-neutral-900 dark:bg-white rounded-full shadow-sm"
                  transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* 3-Column Grid with layout animations */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((work) => (
            <motion.div
              layout
              key={work.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              whileHover={{ y: -6, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleWorkClick(work)}
              className="group cursor-pointer rounded-3xl overflow-hidden bg-white dark:bg-[#14151B] border border-black/[0.06] dark:border-white/[0.08] p-4 sm:p-5 flex flex-col justify-between shadow-[0_4px_24px_-4px_rgba(0,0,0,0.03)] dark:shadow-none hover:shadow-2xl dark:hover:shadow-[0_4px_30px_rgba(0,0,0,0.5)] transition-all duration-300"
            >
              {/* Visual Header */}
              <div className={`relative rounded-2xl overflow-hidden aspect-[4/3] ${work.bgTone} mb-5 flex items-center justify-center p-3 transition-colors`}>
                <img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-full object-cover object-top rounded-xl transition-transform duration-700 group-hover:scale-108"
                />

                {/* Verified Domain Badge if present */}
                {work.url && (
                  <div className="absolute top-5 left-5 px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md text-white text-[11px] font-medium tracking-wide flex items-center gap-2 shadow-lg border border-white/10 z-10">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{work.tag}</span>
                  </div>
                )}

                {/* Circular Action Button with magnetic rotation */}
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 45 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#111111]/90 dark:bg-white/90 text-white dark:text-black flex items-center justify-center backdrop-blur-sm shadow-md transition-colors group-hover:bg-[#000000] dark:group-hover:bg-white z-10"
                >
                  <ArrowUpRight className="w-5 h-5 text-white dark:text-black" />
                </motion.div>
              </div>

              {/* Title & Info */}
              <div className="px-1 space-y-1.5">
                <div className="flex items-center justify-between text-xs text-neutral-400 dark:text-neutral-500">
                  <span>{work.tag}</span>
                  <span>{work.year}</span>
                </div>
                <h3 className="text-base font-semibold text-neutral-900 dark:text-white group-hover:text-black dark:group-hover:text-white transition-colors">
                  {work.title}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed line-clamp-2">
                  {work.description}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};
