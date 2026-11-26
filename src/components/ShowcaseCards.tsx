import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../context';

interface ShowcaseCardsProps {
  onSelectProject?: (title: string) => void;
}

interface ShowcaseItem {
  id: string;
  title: string;
  year: string;
  category: string;
  subtitle: string;
  image: string;
  bgColor: string;
  url?: string;
  badge?: string;
}

export const ShowcaseCards: React.FC<ShowcaseCardsProps> = ({ onSelectProject }) => {
  const { t } = useApp();

  const showcaseItems: ShowcaseItem[] = [
    {
      id: 'showcase-1',
      title: t('showcaseTitle1'),
      year: '2024',
      category: t('showcaseCat1'),
      subtitle: t('showcaseSub1'),
      image: '/images/jakevo-portal.jpg',
      bgColor: 'bg-[#EDE7DE] dark:bg-[#1D1E26]',
      url: 'https://jakevo.jakarta.go.id',
      badge: 'jakevo.jakarta.go.id',
    },
    {
      id: 'showcase-2',
      title: t('showcaseTitle2'),
      year: '2024',
      category: t('showcaseCat2'),
      subtitle: t('showcaseSub2'),
      image: '/images/oss-portal.jpg',
      bgColor: 'bg-[#F2EFE9] dark:bg-[#1E1B18]',
      url: 'https://oss.go.id',
      badge: 'oss.go.id',
    },
    {
      id: 'showcase-3',
      title: t('showcaseTitle3'),
      year: '2025',
      category: t('showcaseCat3'),
      subtitle: t('showcaseSub3'),
      image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=700',
      bgColor: 'bg-[#ECE8E2] dark:bg-[#20222B]',
      url: 'https://play.fiba3x3.com',
      badge: 'play.fiba3x3.com',
    },
  ];

  const handleCardClick = (item: ShowcaseItem) => {
    if (item.url) {
      window.open(item.url, '_blank', 'noopener,noreferrer');
    } else {
      onSelectProject?.(item.title);
    }
  };

  return (
    <section id="showcase" className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {showcaseItems.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6, scale: 1.015 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleCardClick(item)}
            className="group cursor-pointer rounded-3xl overflow-hidden flex flex-col justify-between p-4 sm:p-5 transition-all duration-300 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] dark:shadow-none hover:shadow-2xl dark:hover:shadow-[0_4px_30px_rgba(0,0,0,0.5)] bg-white dark:bg-[#14151B] border border-black/[0.05] dark:border-white/[0.08]"
          >
            {/* Visual Container */}
            <div className={`relative rounded-2xl overflow-hidden aspect-[4/3] ${item.bgColor} mb-4 flex items-center justify-center p-3 transition-colors`}>
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover object-top rounded-xl transition-transform duration-700 group-hover:scale-108"
              />

              {/* Verified Domain Badge if present */}
              {item.badge && (
                <div className="absolute top-5 left-5 px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md text-white text-[11px] font-medium tracking-wide flex items-center gap-2 shadow-lg border border-white/10 z-10">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{item.badge}</span>
                </div>
              )}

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

            {/* Bottom Card Meta */}
            <div className="px-1 pt-1 pb-2 flex items-baseline justify-between gap-2">
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-neutral-900 dark:text-white group-hover:text-black dark:group-hover:text-white transition-colors">
                  {item.title} <span className="text-neutral-400 dark:text-neutral-500 font-normal">— {item.year}</span>
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 line-clamp-1">
                  {item.subtitle}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
