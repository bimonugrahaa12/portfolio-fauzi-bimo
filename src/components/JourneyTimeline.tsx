import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface JourneyTimelineProps {
  onOpenBooking: (type?: 'consultation' | 'basketball') => void;
}

export const JourneyTimeline: React.FC<JourneyTimelineProps> = ({ onOpenBooking }) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(3); // Row 4 expanded by default as in Dribbble mockup

  const experiences = [
    {
      company: 'UP PMPTSP Kelurahan Bintaro, Jakarta Selatan',
      period: 'Februari 2021 — Sekarang',
      role: 'Pengelola Pelayanan Perizinan & Non-Perizinan Terpadu',
      tags: ['DPMPTSP', 'Pelayanan Publik'],
      details: 'Memimpin loket pelayanan terpadu, pemrosesan izin usaha berbasis risiko (OSS-RBA), perizinan tata ruang dan non-perizinan, serta pendampingan langsung warga masyarakat dan pelaku usaha Bintaro.',
    },
    {
      company: 'DPMPTSP Provinsi DKI Jakarta (Pusat & Wilayah)',
      period: 'Maret 2018 — Februari 2021',
      role: 'Analis Fasilitasi & Promosi Investasi Daerah',
      tags: ['Investasi Daerah', 'Regulasi OSS'],
      details: 'Menyusun kajian potensi investasi sektoral, fasilitasi kendala penanaman modal (debottlenecking), serta penyusunan materi promosi investasi daerah berbasis platform web.',
    },
    {
      company: 'Komunitas Basket Rabu Bahagia',
      period: 'Februari 2022 — Sekarang',
      role: 'Founder & Head of Community Sports Organizer',
      tags: ['The Forum Bintaro', 'Komunitas'],
      details: 'Menginisiasi wadah olahraga basket mingguan rutin setiap Rabu malam di The Forum Sports Hub Bintaro, menyatukan 150+ anggota, turnamen internal, dan sinergi wirausaha lokal.',
    },
    {
      company: 'The Forum Sports Hub Bintaro — Arena Event & Liga',
      period: '2023 — Sekarang',
      role: 'Community Lead & Sports Coordinator',
      tags: ['Sports Arena', 'Event & Liga'],
      isFeatured: true, // Expanded 3-image card like Dribbble shot!
      images: [
        'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=400',
        'https://images.unsplash.com/photo-1519766304817-4f37bda74a29?auto=format&fit=crop&q=80&w=400',
        'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=400',
      ],
      details: 'Mengkoordinasikan pertandingan rutin, latihan terstruktur, mini-tournament, dan program kebersamaan di lapangan indoor The Forum Bintaro, menciptakan lingkungan positif dan sehat.',
    },
    {
      company: 'Klinik Konsultasi Legalitas & NIB UMKM Bintaro',
      period: 'Januari 2020 — Sekarang',
      role: 'Fasilitator & Konsultan Legalitas Usaha Mikro',
      tags: ['UMKM Bintaro', 'Legalitas NIB'],
      details: 'Program proaktif jemput bola perizinan untuk membantu pedagang, pengusaha kuliner, dan wirausaha kreatif di Bintaro mendapatkan legalitas usaha lengkap secara cuma-cuma.',
    },
  ];

  return (
    <section id="journey" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-black/[0.06]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left Column: Heading & Description */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <span className="text-xs font-semibold tracking-wider uppercase text-neutral-400">
              * Experience
            </span>
            <h2 className="text-4xl sm:text-5xl font-normal tracking-tight text-neutral-900 font-display">
              Explore My Journey
            </h2>
          </div>

          <p className="text-base text-neutral-600 leading-relaxed">
            Perjalanan dedikasi sebagai aparatur sipil negara di bidang perizinan, fasilitasi iklim investasi di Jakarta Selatan, serta inisiator komunitas olahraga yang aktif di The Forum Bintaro.
          </p>

          <div className="pt-2">
            <a
              href="#konsultasi"
              onClick={(e) => {
                e.preventDefault();
                onOpenBooking('consultation');
              }}
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white border border-neutral-300 text-neutral-900 hover:bg-neutral-50 transition-all text-xs font-medium shadow-xs"
            >
              <span>Unduh Profil & Portofolio Lengkap</span>
              <ArrowUpRight className="w-4 h-4 text-neutral-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* Right Column: Timeline Rows */}
        <div className="lg:col-span-7 space-y-4">
          {experiences.map((exp, idx) => {
            const isExpanded = expandedIndex === idx;

            if (exp.isFeatured) {
              // Featured row with 3 image thumbnails (exact Dribbble shot style)
              return (
                <div
                  key={exp.company}
                  className="rounded-3xl bg-neutral-100/80 border border-black/[0.06] p-5 sm:p-6 space-y-4 transition-all"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base font-semibold text-neutral-900">
                        {exp.company}
                      </h3>
                      <div className="text-xs text-neutral-500 mt-0.5">
                        {exp.role} · {exp.period}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {exp.tags.map((t) => (
                        <span key={t} className="text-[10px] font-medium px-2.5 py-1 rounded-full bg-neutral-900 text-white">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* 3 Photos Grid */}
                  <div className="grid grid-cols-3 gap-2.5 pt-1">
                    {exp.images?.map((imgUrl, i) => (
                      <div key={i} className="aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-200">
                        <img
                          src={imgUrl}
                          alt="The Forum Bintaro"
                          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Description & Circular Action */}
                  <div className="flex items-center justify-between pt-2 gap-4">
                    <p className="text-xs text-neutral-600 leading-relaxed max-w-lg">
                      {exp.details}
                    </p>

                    <button
                      type="button"
                      onClick={() => onOpenBooking('basketball')}
                      className="w-10 h-10 rounded-full bg-[#111111] text-white flex items-center justify-center shrink-0 hover:scale-105 transition-transform"
                      title="Lihat detail komunitas"
                    >
                      <ArrowUpRight className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </div>
              );
            }

            // Normal timeline row
            return (
              <div
                key={exp.company}
                onClick={() => setExpandedIndex(isExpanded ? null : idx)}
                className="cursor-pointer rounded-2xl p-4 sm:p-5 border border-black/[0.05] bg-white hover:bg-neutral-50/70 transition-all shadow-[0_2px_12px_rgba(0,0,0,0.02)]"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-neutral-900">
                      {exp.company}
                    </h3>
                    <div className="text-xs text-neutral-500 mt-0.5">
                      {exp.period} · <span className="text-neutral-700 font-medium">{exp.role}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-medium px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-600 border border-black/[0.04]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Optional expanded detail */}
                {isExpanded && (
                  <p className="text-xs text-neutral-600 leading-relaxed pt-3 mt-3 border-t border-black/[0.04]">
                    {exp.details}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
