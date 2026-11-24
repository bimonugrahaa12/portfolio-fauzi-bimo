import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LatestWorksProps {
  onOpenBooking?: () => void;
}

export const LatestWorks: React.FC<LatestWorksProps> = ({ onOpenBooking }) => {
  const [activeFilter, setActiveFilter] = useState('All');

  const projects = [
    {
      id: 'work-1',
      title: 'Sistem Verifikasi & Antrean Digital',
      year: '2024',
      category: 'Perizinan & Digital',
      description: 'Platform antrean digital dan unggah berkas perizinan untuk mempercepat verifikasi dokumen di UP PMPTSP Kelurahan Bintaro.',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=700',
      tag: 'UI/UX & Web Portal',
      bgTone: 'bg-[#E5ECEC]',
    },
    {
      id: 'work-2',
      title: 'Peta Potensi Investasi Bintaro',
      year: '2024',
      category: 'Investasi Daerah',
      description: 'Dashboard interaktif pemetaan lokasi strategis, demografi konsumen, dan sektor potensial penanaman modal di Jakarta Selatan.',
      image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&q=80&w=700',
      tag: 'GIS & Data Analytics',
      bgTone: 'bg-[#F3EFE6]',
    },
    {
      id: 'work-3',
      title: 'Basket Rabu Bahagia Hub',
      year: '2024',
      category: 'Komunitas Olahraga',
      description: 'Website resmi jadwal mingguan, statistik laga mini-turnamen, dan registrasi anggota The Forum Sports Hub Bintaro.',
      image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=700',
      tag: 'Community Platform',
      bgTone: 'bg-[#ECE8F0]',
    },
  ];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="works" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-black/[0.06]">
      {/* Header with Title and Category Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
      >
        <div className="space-y-3">
          <span className="text-xs font-semibold tracking-wider uppercase text-neutral-400">
            * Portfolio
          </span>
          <h2 className="text-4xl sm:text-5xl font-normal tracking-tight text-neutral-900 font-display">
            Latest Works
          </h2>
        </div>

        {/* Filter Tabs with Shared Layout Pill Animation */}
        <div className="flex flex-wrap items-center gap-2 p-1 bg-neutral-100/70 rounded-full border border-black/[0.04]">
          {['All', 'Perizinan & Digital', 'Investasi Daerah', 'Komunitas Olahraga'].map((filter) => (
            <motion.button
              key={filter}
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setActiveFilter(filter)}
              className={`relative px-4 py-2 rounded-full text-xs font-medium transition-colors ${
                activeFilter === filter ? 'text-white' : 'text-neutral-600 hover:text-black'
              }`}
            >
              {activeFilter === filter && (
                <motion.div
                  layoutId="active-work-filter"
                  className="absolute inset-0 bg-neutral-900 rounded-full shadow-sm"
                  transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                />
              )}
              <span className="relative z-10">{filter}</span>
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
              onClick={onOpenBooking}
              className="group cursor-pointer rounded-3xl overflow-hidden bg-white border border-black/[0.06] p-4 sm:p-5 flex flex-col justify-between shadow-[0_4px_24px_-4px_rgba(0,0,0,0.03)] hover:shadow-2xl transition-all duration-300"
            >
              {/* Visual Header */}
              <div className={`relative rounded-2xl overflow-hidden aspect-[4/3] ${work.bgTone} mb-5 flex items-center justify-center p-3`}>
                <img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-full object-cover rounded-xl transition-transform duration-700 group-hover:scale-108"
                />

                {/* Circular Action Button with magnetic rotation */}
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 45 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#111111]/90 text-white flex items-center justify-center backdrop-blur-sm shadow-md transition-colors group-hover:bg-[#000000]"
                >
                  <ArrowUpRight className="w-5 h-5 text-white" />
                </motion.div>
              </div>

              {/* Title & Info */}
              <div className="px-1 space-y-1.5">
                <div className="flex items-center justify-between text-xs text-neutral-400">
                  <span>{work.tag}</span>
                  <span>{work.year}</span>
                </div>
                <h3 className="text-base font-semibold text-neutral-900 group-hover:text-black transition-colors">
                  {work.title}
                </h3>
                <p className="text-xs text-neutral-500 leading-relaxed line-clamp-2">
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
