import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../context';

export const InsightsBlog: React.FC = () => {
  const { t } = useApp();

  const articles = [
    {
      id: 'article-1',
      title: t('article1Title'),
      excerpt: t('article1Desc'),
      date: '15 Mar 2024',
      readTime: '5 min read',
      tag: 'Public Service UX',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600',
    },
    {
      id: 'article-2',
      title: t('article2Title'),
      excerpt: t('article2Desc'),
      date: '10 Mar 2024',
      readTime: '4 min read',
      tag: 'Community Culture',
      image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=600',
    },
    {
      id: 'article-3',
      title: t('article3Title'),
      excerpt: t('article3Desc'),
      date: '28 Feb 2024',
      readTime: '6 min read',
      tag: 'OSS & Investasi',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600',
    },
  ];

  return (
    <section id="articles" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-black/[0.06] dark:border-white/[0.08] transition-colors">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="space-y-3 mb-12"
      >
        <span className="text-xs font-semibold tracking-wider uppercase text-neutral-400 dark:text-neutral-500">
          {t('insightsBadge')}
        </span>
        <h2 className="text-4xl sm:text-5xl font-normal tracking-tight text-neutral-900 dark:text-white font-display transition-colors">
          {t('insightsTitle')}
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {articles.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6, scale: 1.015 }}
            whileTap={{ scale: 0.98 }}
            className="group cursor-pointer rounded-3xl overflow-hidden bg-white dark:bg-[#14151B] border border-black/[0.06] dark:border-white/[0.08] p-4 sm:p-5 flex flex-col justify-between shadow-[0_4px_24px_-4px_rgba(0,0,0,0.03)] dark:shadow-none hover:shadow-2xl dark:hover:shadow-[0_4px_30px_rgba(0,0,0,0.5)] transition-all duration-300"
          >
            <div>
              {/* Image Thumbnail with zoom */}
              <div className="rounded-2xl overflow-hidden aspect-[16/10] bg-neutral-100 dark:bg-neutral-800 mb-4 relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <span className="absolute top-3 left-3 text-[10px] font-semibold px-2.5 py-1 rounded-full bg-white/95 dark:bg-[#14151B]/95 backdrop-blur-sm text-neutral-800 dark:text-neutral-200 shadow-sm">
                  {item.tag}
                </span>
              </div>

              {/* Date & Time pill */}
              <div className="flex items-center gap-2 text-[11px] text-neutral-400 dark:text-neutral-500 mb-2">
                <span>{item.date}</span>
                <span>•</span>
                <span>{item.readTime}</span>
              </div>

              {/* Title */}
              <h3 className="text-base font-semibold text-neutral-900 dark:text-white leading-snug group-hover:text-black dark:group-hover:text-neutral-100 transition-colors">
                {item.title}
              </h3>

              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2 leading-relaxed line-clamp-2">
                {item.excerpt}
              </p>
            </div>

            {/* Read Article Link */}
            <div className="pt-4 mt-4 border-t border-black/[0.04] dark:border-white/[0.06] flex items-center justify-between text-xs font-medium text-neutral-800 dark:text-neutral-200">
              <span className="group-hover:text-black dark:group-hover:text-white font-semibold transition-colors">
                {t('insightsReadMore')}
              </span>
              <motion.span
                whileHover={{ scale: 1.15, rotate: 45 }}
                className="w-7 h-7 rounded-full bg-neutral-100 dark:bg-neutral-800 group-hover:bg-[#111111] dark:group-hover:bg-white text-neutral-800 dark:text-neutral-200 group-hover:text-white dark:group-hover:text-black flex items-center justify-center transition-colors"
              >
                <ArrowUpRight className="w-3.5 h-3.5" />
              </motion.span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};
