import React, { useState } from 'react';
import { ArrowUpRight, BookOpen, Clock, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../context';
import { articlesData, type ArticleData } from '../data/articles';
import { ArticleModal } from './ArticleModal';
import { FormattedText } from './FormattedText';
import { ParallaxLayer, ParallaxMedia } from './Parallax';

interface InsightsBlogProps {
  onOpenBooking?: (type?: 'consultation' | 'basketball') => void;
}

export const InsightsBlog: React.FC<InsightsBlogProps> = ({ onOpenBooking }) => {
  const { language, t } = useApp();
  const [selectedArticle, setSelectedArticle] = useState<ArticleData | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpenArticle = (article: ArticleData) => {
    setSelectedArticle(article);
    setModalOpen(true);
  };

  return (
    <section id="articles" className="py-14 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-black/[0.06] dark:border-white/[0.08] overflow-x-clip transition-colors">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="space-y-2.5 sm:space-y-3 mb-8 sm:mb-12"
      >
        <span className="text-xs font-semibold tracking-wider uppercase text-neutral-400 dark:text-neutral-500">
          {t('insightsBadge')}
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-neutral-900 dark:text-white font-display transition-colors">
          {t('insightsTitle')}
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
        {articlesData.map((item, idx) => {
          const title = language === 'en' ? item.title.en : item.title.id;
          const excerpt = language === 'en' ? item.excerpt.en : item.excerpt.id;
          const category = language === 'en' ? item.category.en : item.category.id;

          return (
            <ParallaxLayer
              key={item.id}
              offset={idx === 1 ? -14 : 12}
              desktopOnly
              className="h-full"
            >
              <motion.article
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -5, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpenArticle(item);
                  }
                }}
                onClick={() => handleOpenArticle(item)}
                className="h-full group cursor-pointer rounded-3xl overflow-hidden bg-white dark:bg-[#14151B] border border-black/[0.06] dark:border-white/[0.08] p-4 sm:p-5 flex flex-col justify-between shadow-[0_4px_24px_-4px_rgba(0,0,0,0.03)] dark:shadow-none hover:shadow-2xl dark:hover:shadow-[0_4px_30px_rgba(0,0,0,0.5)] transition-shadow duration-300"
              >
                <div>
                  {/* Image Thumbnail with scroll parallax & zoom */}
                  <div className="rounded-2xl overflow-hidden aspect-[16/10] bg-neutral-100 dark:bg-neutral-800 mb-4 relative">
                    <ParallaxMedia distance={14} scale={1.12}>
                      <img
                        src={item.image}
                        alt={title}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    </ParallaxMedia>
                  <span className="absolute top-3 left-3 text-[10px] font-semibold px-2.5 py-1 rounded-full bg-white/95 dark:bg-[#14151B]/95 backdrop-blur-sm text-neutral-800 dark:text-neutral-200 shadow-sm border border-black/5 dark:border-white/10">
                    {category}
                  </span>
                  {item.tag && (
                    <span className="absolute bottom-3 right-3 text-[10px] font-medium px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-white shadow-sm">
                      {item.tag}
                    </span>
                  )}
                </div>

                {/* Date & Time pill */}
                <div className="flex items-center gap-2 text-[11px] text-neutral-400 dark:text-neutral-500 mb-2">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {item.date}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {item.readTime}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-base font-semibold text-neutral-900 dark:text-white leading-snug group-hover:text-black dark:group-hover:text-neutral-100 transition-colors line-clamp-2">
                  <FormattedText text={title} />
                </h3>

                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2 leading-relaxed line-clamp-3">
                  <FormattedText text={excerpt} />
                </p>
              </div>

              {/* Read Article Link */}
              <div className="pt-4 mt-4 border-t border-black/[0.04] dark:border-white/[0.06] flex items-center justify-between text-xs font-medium text-neutral-800 dark:text-neutral-200">
                <span className="group-hover:text-black dark:group-hover:text-white font-semibold transition-colors flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-neutral-400 group-hover:text-black dark:group-hover:text-white transition-colors" />
                  <span>{t('insightsReadMore')}</span>
                </span>
                <motion.span
                  whileHover={{ scale: 1.15, rotate: 45 }}
                  className="w-7 h-7 rounded-full bg-neutral-100 dark:bg-neutral-800 group-hover:bg-[#111111] dark:group-hover:bg-white text-neutral-800 dark:text-neutral-200 group-hover:text-white dark:group-hover:text-black flex items-center justify-center transition-colors"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </motion.span>
              </div>
              </motion.article>
            </ParallaxLayer>
          );
        })}
      </div>

      {/* Interactive Full Article Reader Modal */}
      <ArticleModal
        article={selectedArticle}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onOpenBooking={onOpenBooking}
      />
    </section>
  );
};
