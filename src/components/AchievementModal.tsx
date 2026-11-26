import React, { useEffect, useState } from 'react';
import { X, ArrowUpRight, Award, Trophy, ShieldCheck, CheckCircle2, Plus, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { AchievementCategory, AchievementItem } from '../data/achievements';
import { useApp } from '../context';
import { FormattedText } from './FormattedText';

interface AchievementDetailModalProps {
  achievement: AchievementItem | null;
  isOpen: boolean;
  onClose: () => void;
  onDeleteCustom?: (id: string) => void;
}

export const AchievementDetailModal: React.FC<AchievementDetailModalProps> = ({
  achievement,
  isOpen,
  onClose,
  onDeleteCustom,
}) => {
  const { language } = useApp();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!achievement) return null;

  const title = language === 'en' ? achievement.title.en : achievement.title.id;
  const badge = language === 'en' ? achievement.badge.en : achievement.badge.id;
  const issuer = language === 'en' ? achievement.issuer.en : achievement.issuer.id;
  const subtitle = language === 'en' ? achievement.subtitle.en : achievement.subtitle.id;
  const details = language === 'en' ? achievement.details.en : achievement.details.id;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-neutral-950/70 dark:bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 24 }}
            transition={{ type: 'spring', damping: 28, stiffness: 350 }}
            className="relative w-full max-w-2xl max-h-[90vh] flex flex-col bg-white dark:bg-[#121318] text-neutral-900 dark:text-neutral-100 rounded-3xl shadow-2xl border border-black/[0.08] dark:border-white/[0.1] overflow-hidden z-10 my-auto"
          >
            {/* Header Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-white/90 dark:bg-[#121318]/90 backdrop-blur-md border-b border-black/[0.06] dark:border-white/[0.08]">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200">
                  {achievement.category === 'asn' ? (
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Trophy className="w-3.5 h-3.5 text-amber-500" />
                  )}
                  <span>{badge}</span>
                </span>
                <span className="text-xs text-neutral-400 dark:text-neutral-500">
                  • {achievement.year}
                </span>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 flex items-center justify-center transition-colors"
                aria-label="Tutup"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto px-6 sm:px-8 py-6 space-y-6">
              <div className={`relative rounded-2xl overflow-hidden aspect-[16/9] max-h-[280px] ${achievement.bgColor} p-3`}>
                <img
                  src={achievement.image}
                  alt={title}
                  className="w-full h-full object-cover rounded-xl shadow-sm"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  <Award className="w-4 h-4 text-neutral-400" />
                  <span>{issuer}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white leading-snug">
                  {title}
                </h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  <FormattedText text={subtitle} />
                </p>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-neutral-50 dark:bg-[#181A22] border border-black/[0.05] dark:border-white/[0.08] space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  {language === 'en' ? 'Verified Achievement Notes' : 'Rincian Capaian & Dokumentasi'}
                </h3>
                <ul className="space-y-2.5">
                  {details.map((line, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <FormattedText text={line} />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                {achievement.isCustom && onDeleteCustom ? (
                  <button
                    type="button"
                    onClick={() => {
                      onDeleteCustom(achievement.id);
                      onClose();
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/50 text-xs font-semibold transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{language === 'en' ? 'Remove Entry' : 'Hapus Prestasi'}</span>
                  </button>
                ) : (
                  <div />
                )}

                {achievement.url && (
                  <a
                    href={achievement.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:bg-neutral-800 dark:hover:bg-neutral-200 text-xs font-semibold shadow-sm transition-colors"
                  >
                    <span>
                      {language === 'en' ? 'Verify Official Reference' : 'Lihat Referensi Resmi'}
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

interface AddAchievementModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (item: AchievementItem) => void;
}

const IMAGE_PRESETS = [
  { labelId: 'Foto Gedung Balai Kota DKI (ASN)', labelEn: 'Jakarta City Hall (ASN)', path: '/images/asn-balaikota.jpg' },
  { labelId: 'Foto Pertandingan Basket FIBA 3x3', labelEn: 'FIBA 3x3 Match Photo', path: '/images/fiba-3x3-match.jpg' },
  { labelId: 'Foto Lapangan Basket Indoor', labelEn: 'Indoor Basketball Court', path: '/images/basket-court.jpg' },
  { labelId: 'Foto Ring & Bola Basket', labelEn: 'Basketball & Hoop', path: '/images/basket-hoop.jpg' },
];

export const AddAchievementModal: React.FC<AddAchievementModalProps> = ({
  isOpen,
  onClose,
  onAdd,
}) => {
  const { language } = useApp();
  const [category, setCategory] = useState<AchievementCategory>('asn');
  const [title, setTitle] = useState('');
  const [issuer, setIssuer] = useState('');
  const [year, setYear] = useState('2026');
  const [subtitle, setSubtitle] = useState('');
  const [url, setUrl] = useState('');
  const [selectedImage, setSelectedImage] = useState(IMAGE_PRESETS[0].path);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !issuer.trim() || !subtitle.trim()) return;

    const newItem: AchievementItem = {
      id: `ach-custom-${Date.now()}`,
      category,
      year: year.trim() || '2026',
      image: selectedImage,
      bgColor: category === 'asn' ? 'bg-[#EDE7DE] dark:bg-[#1D1E26]' : 'bg-[#ECE8E2] dark:bg-[#20222B]',
      url: url.trim() ? url.trim() : undefined,
      badge: {
        id: category === 'asn' ? 'Prestasi ASN' : 'Prestasi Basket',
        en: category === 'asn' ? 'Civil Service Award' : 'Basketball Honour',
      },
      issuer: { id: issuer.trim(), en: issuer.trim() },
      title: { id: title.trim(), en: title.trim() },
      subtitle: { id: subtitle.trim(), en: subtitle.trim() },
      details: {
        id: [subtitle.trim()],
        en: [subtitle.trim()],
      },
      isCustom: true,
    };

    onAdd(newItem);
    setTitle('');
    setIssuer('');
    setSubtitle('');
    setUrl('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-neutral-950/70 dark:bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 24 }}
            transition={{ type: 'spring', damping: 28, stiffness: 350 }}
            className="relative w-full max-w-lg max-h-[90vh] flex flex-col bg-white dark:bg-[#121318] text-neutral-900 dark:text-neutral-100 rounded-3xl shadow-2xl border border-black/[0.08] dark:border-white/[0.1] overflow-hidden z-10 my-auto"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-black/[0.06] dark:border-white/[0.08]">
              <h2 className="text-base font-semibold text-neutral-900 dark:text-white flex items-center gap-2">
                <Plus className="w-4 h-4" />
                <span>{language === 'en' ? 'Add New Achievement' : 'Tambah Prestasi Baru'}</span>
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-4 text-xs">
              {/* Category Selector */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCategory('asn');
                    setSelectedImage('/images/asn-balaikota.jpg');
                  }}
                  className={`py-2.5 px-3 rounded-xl font-semibold border transition-colors flex items-center justify-center gap-1.5 ${
                    category === 'asn'
                      ? 'bg-neutral-900 dark:bg-white text-white dark:text-black border-transparent'
                      : 'bg-neutral-50 dark:bg-[#181A22] text-neutral-600 dark:text-neutral-300 border-black/10 dark:border-white/10'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{language === 'en' ? 'Civil Service (ASN)' : 'Prestasi ASN'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCategory('basketball');
                    setSelectedImage('/images/fiba-3x3-match.jpg');
                  }}
                  className={`py-2.5 px-3 rounded-xl font-semibold border transition-colors flex items-center justify-center gap-1.5 ${
                    category === 'basketball'
                      ? 'bg-neutral-900 dark:bg-white text-white dark:text-black border-transparent'
                      : 'bg-neutral-50 dark:bg-[#181A22] text-neutral-600 dark:text-neutral-300 border-black/10 dark:border-white/10'
                  }`}
                >
                  <Trophy className="w-3.5 h-3.5" />
                  <span>{language === 'en' ? 'Basketball' : 'Prestasi Basket'}</span>
                </button>
              </div>

              <div>
                <label className="block font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                  {language === 'en' ? 'Achievement / Award Title *' : 'Judul Prestasi / Penghargaan *'}
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={language === 'en' ? 'e.g., Juara 1 Kejuaraan Basket 3x3...' : 'Misal: Penghargaan Pegawai Teladan / Juara 1 3x3...'}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#181A22] border border-black/10 dark:border-white/10 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                    {language === 'en' ? 'Issuer / Tournament *' : 'Instansi / Turnamen *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={issuer}
                    onChange={(e) => setIssuer(e.target.value)}
                    placeholder="DPMPTSP DKI Jakarta / PERBASI"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#181A22] border border-black/10 dark:border-white/10 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                  />
                </div>
                <div>
                  <label className="block font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                    {language === 'en' ? 'Year *' : 'Tahun *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    placeholder="2026"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#181A22] border border-black/10 dark:border-white/10 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                  {language === 'en' ? 'Description & Highlights *' : 'Deskripsi & Rincian Capaian *'}
                </label>
                <textarea
                  required
                  rows={3}
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder={language === 'en' ? 'Describe the achievement, milestone, or award details...' : 'Tuliskan ringkasan prestasi, sertifikat, atau catatan pertandingan...'}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#181A22] border border-black/10 dark:border-white/10 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white resize-none"
                />
              </div>

              <div>
                <label className="block font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                  {language === 'en' ? 'Cover Image' : 'Pilihan Foto Sampul'}
                </label>
                <select
                  value={selectedImage}
                  onChange={(e) => setSelectedImage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#181A22] border border-black/10 dark:border-white/10 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                >
                  {IMAGE_PRESETS.map((preset) => (
                    <option key={preset.path} value={preset.path}>
                      {language === 'en' ? preset.labelEn : preset.labelId}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                  {language === 'en' ? 'Reference / Certificate URL (Optional)' : 'Tautan Sertifikat / Link Resmi (Opsional)'}
                </label>
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#181A22] border border-black/10 dark:border-white/10 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-medium"
                >
                  {language === 'en' ? 'Cancel' : 'Batal'}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-semibold shadow-sm hover:opacity-90 transition-opacity"
                >
                  {language === 'en' ? 'Save Achievement' : 'Simpan Prestasi'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
