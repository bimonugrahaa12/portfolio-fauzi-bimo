import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, ShieldCheck, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context';
import { submitConsultation, submitBasketballRsvp } from '../lib/supabase';
import type { ConsultationFormState, BasketballRsvpState } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'consultation' | 'basketball';
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'consultation',
}) => {
  const [activeTab, setActiveTab] = useState<'consultation' | 'basketball'>(initialTab);
  const { t, language } = useApp();

  // Consultation Form state
  const [consultForm, setConsultForm] = useState<ConsultationFormState>({
    fullName: '',
    phoneNumber: '',
    email: '',
    businessName: '',
    serviceType: 'NIB_OSS',
    preferredDate: '',
    notes: '',
  });

  // Basketball Form state
  const [basketForm, setBasketForm] = useState<BasketballRsvpState>({
    fullName: '',
    whatsappNumber: '',
    instagramHandle: '',
    sessionDate: 'Rabu, 20:00 WIB (The Forum Bintaro)',
    position: 'Casual / All-Around',
    attendanceStatus: 'Hadir',
    notes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ success: boolean; message: string } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleConsultationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consultForm.fullName || !consultForm.phoneNumber) {
      setStatusMessage({ 
        success: false, 
        message: language === 'en' ? 'Please fill in full name and WhatsApp number!' : 'Harap isi nama lengkap dan nomor WhatsApp!' 
      });
      return;
    }

    setIsSubmitting(true);
    setStatusMessage(null);
    const res = await submitConsultation(consultForm);
    setIsSubmitting(false);
    setStatusMessage(res);

    if (res.success) {
      setConsultForm({
        fullName: '',
        phoneNumber: '',
        email: '',
        businessName: '',
        serviceType: 'NIB_OSS',
        preferredDate: '',
        notes: '',
      });
    }
  };

  const handleBasketballSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!basketForm.fullName || !basketForm.whatsappNumber) {
      setStatusMessage({ 
        success: false, 
        message: language === 'en' ? 'Please fill in full name and WhatsApp number!' : 'Harap isi nama lengkap dan nomor WhatsApp!' 
      });
      return;
    }

    setIsSubmitting(true);
    setStatusMessage(null);
    const res = await submitBasketballRsvp(basketForm);
    setIsSubmitting(false);
    setStatusMessage(res);

    if (res.success) {
      setBasketForm({
        fullName: '',
        whatsappNumber: '',
        instagramHandle: '',
        sessionDate: 'Rabu, 20:00 WIB (The Forum Bintaro)',
        position: 'Casual / All-Around',
        attendanceStatus: 'Hadir',
        notes: '',
      });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-y-auto bg-black/60 dark:bg-black/80 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeTab === 'consultation' ? t('modalTitleConsult') : t('modalTitleBasket')}
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 24 }}
            transition={{ type: 'spring', damping: 28, stiffness: 360 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[92dvh] flex flex-col bg-[#FBFBFC] dark:bg-[#14151B] rounded-t-3xl sm:rounded-[32px] border border-black/[0.08] dark:border-white/[0.08] shadow-2xl overflow-hidden text-neutral-900 dark:text-white sm:my-auto transition-colors"
          >
            {/* Header with Close Button */}
            <div className="px-4 sm:px-8 pt-5 sm:pt-7 pb-3.5 sm:pb-4 flex items-center justify-between gap-3 border-b border-black/[0.06] dark:border-white/[0.08] shrink-0">
              <div className="min-w-0">
                <h2 className="text-lg sm:text-2xl font-normal tracking-tight text-neutral-900 dark:text-white font-display leading-snug">
                  {activeTab === 'consultation' ? t('modalTitleConsult') : t('modalTitleBasket')}
                </h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 truncate">
                  {activeTab === 'consultation' ? t('modalSubConsult') : t('modalSubBasket')}
                </p>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.08, rotate: 90 }}
                whileTap={{ scale: 0.92 }}
                onClick={onClose}
                aria-label="Tutup"
                className="w-11 h-11 shrink-0 rounded-full bg-white dark:bg-[#1C1E26] border border-black/[0.08] dark:border-white/[0.1] flex items-center justify-center hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors shadow-xs text-neutral-700 dark:text-neutral-300 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Tab Switcher with sliding animation */}
            <div className="px-4 sm:px-8 pt-4 shrink-0">
              <div className="grid grid-cols-2 p-1 rounded-2xl bg-neutral-200/60 dark:bg-[#181A22] text-[11px] sm:text-xs font-semibold relative gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('consultation');
                    setStatusMessage(null);
                  }}
                  className={`relative min-h-11 px-2 py-2 rounded-xl transition-colors flex items-center justify-center gap-1.5 sm:gap-2 leading-tight cursor-pointer ${
                    activeTab === 'consultation' 
                      ? 'text-neutral-900 dark:text-white' 
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                  }`}
                >
                  {activeTab === 'consultation' && (
                    <motion.div
                      layoutId="active-modal-tab"
                      className="absolute inset-0 bg-white dark:bg-[#1F222C] rounded-xl shadow-xs"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center justify-center gap-1.5 sm:gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>{t('modalTabConsult')}</span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('basketball');
                    setStatusMessage(null);
                  }}
                  className={`relative min-h-11 px-2 py-2 rounded-xl transition-colors flex items-center justify-center gap-1.5 sm:gap-2 leading-tight cursor-pointer ${
                    activeTab === 'basketball' 
                      ? 'text-neutral-900 dark:text-white' 
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                  }`}
                >
                  {activeTab === 'basketball' && (
                    <motion.div
                      layoutId="active-modal-tab"
                      className="absolute inset-0 bg-white dark:bg-[#1F222C] rounded-xl shadow-xs"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center justify-center gap-1.5 sm:gap-2">
                    <Flame className="w-4 h-4 text-orange-500 shrink-0" />
                    <span>{t('modalTabBasket')}</span>
                  </span>
                </button>
              </div>
            </div>

            {/* Content Body (16px controls prevent iOS Safari zoom on focus) */}
            <div className="p-4 sm:p-8 pb-[calc(1.5rem+env(safe-area-inset-bottom))] flex-1 overflow-y-auto overscroll-contain">
              <AnimatePresence mode="wait">
                {statusMessage && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.97 }}
                    role="status"
                    aria-live="polite"
                    className={`mb-5 p-4 rounded-2xl text-xs flex items-start gap-3 ${
                      statusMessage.success
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                        : 'bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200'
                    }`}
                  >
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                    <div className="leading-relaxed font-medium">{statusMessage.message}</div>
                  </motion.div>
                )}
              </AnimatePresence>

              {activeTab === 'consultation' ? (
                <form onSubmit={handleConsultationSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                        {t('modalLabelName')}
                      </label>
                      <input
                        type="text"
                        required
                        value={consultForm.fullName}
                        onChange={(e) => setConsultForm({ ...consultForm, fullName: e.target.value })}
                        placeholder="Contoh: Budi Santoso"
                        className="w-full min-h-11 px-4 py-2.5 rounded-xl bg-white dark:bg-[#181A22] border border-black/[0.08] dark:border-white/[0.08] text-base sm:text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                        {t('modalLabelPhone')}
                      </label>
                      <input
                        type="tel"
                        required
                        value={consultForm.phoneNumber}
                        onChange={(e) => setConsultForm({ ...consultForm, phoneNumber: e.target.value })}
                        placeholder="0812xxxxxxx"
                        className="w-full min-h-11 px-4 py-2.5 rounded-xl bg-white dark:bg-[#181A22] border border-black/[0.08] dark:border-white/[0.08] text-base sm:text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                        {t('modalLabelEmail')}
                      </label>
                      <input
                        type="email"
                        value={consultForm.email}
                        onChange={(e) => setConsultForm({ ...consultForm, email: e.target.value })}
                        placeholder="nama@email.com"
                        className="w-full min-h-11 px-4 py-2.5 rounded-xl bg-white dark:bg-[#181A22] border border-black/[0.08] dark:border-white/[0.08] text-base sm:text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                        {t('modalLabelBusiness')}
                      </label>
                      <input
                        type="text"
                        value={consultForm.businessName}
                        onChange={(e) => setConsultForm({ ...consultForm, businessName: e.target.value })}
                        placeholder="Contoh: Kopi Bintaro Sejahtera"
                        className="w-full min-h-11 px-4 py-2.5 rounded-xl bg-white dark:bg-[#181A22] border border-black/[0.08] dark:border-white/[0.08] text-base sm:text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                        {t('modalLabelCategory')}
                      </label>
                      <select
                        value={consultForm.serviceType}
                        onChange={(e) => setConsultForm({ ...consultForm, serviceType: e.target.value as any })}
                        className="w-full min-h-11 px-4 py-2.5 rounded-xl bg-white dark:bg-[#181A22] border border-black/[0.08] dark:border-white/[0.08] text-base sm:text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white transition-colors"
                      >
                        <option value="NIB_OSS">NIB OSS-RBA & Izin Berusaha</option>
                        <option value="IZIN_DAERAH">Izin Daerah & Rekomendasi Teknis</option>
                        <option value="KONSULTASI_INVESTASI">Konsultasi Investasi Daerah</option>
                        <option value="PENDAMPINGAN_UMKM">Pendampingan UMKM Bintaro</option>
                        <option value="LAINNYA">Lainnya / Pertanyaan Umum</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                        {t('modalLabelDate')}
                      </label>
                      <input
                        type="date"
                        value={consultForm.preferredDate}
                        onChange={(e) => setConsultForm({ ...consultForm, preferredDate: e.target.value })}
                        className="w-full min-h-11 px-4 py-2.5 rounded-xl bg-white dark:bg-[#181A22] border border-black/[0.08] dark:border-white/[0.08] text-base sm:text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                      {t('modalLabelNotes')}
                    </label>
                    <textarea
                      rows={3}
                      value={consultForm.notes}
                      onChange={(e) => setConsultForm({ ...consultForm, notes: e.target.value })}
                      placeholder={language === 'en' ? 'Describe your licensing or investment questions...' : 'Jelaskan kebutuhan izin atau kendala yang dihadapi...'}
                      className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#181A22] border border-black/[0.08] dark:border-white/[0.08] text-base sm:text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white transition-colors"
                    />
                  </div>

                  <div className="pt-2">
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full min-h-12 py-3.5 rounded-full bg-[#111111] dark:bg-white text-white dark:text-neutral-900 font-semibold text-sm flex items-center justify-center gap-2 hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-colors disabled:opacity-50 shadow-md cursor-pointer"
                    >
                      <Send className="w-4 h-4 shrink-0" />
                      <span>{isSubmitting ? (language === 'en' ? 'Submitting...' : 'Mengirim Data...') : t('modalBtnSubmitConsult')}</span>
                    </motion.button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleBasketballSubmit} className="space-y-4">
                  <div className="p-3.5 sm:p-4 rounded-2xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-800 text-xs text-orange-950 dark:text-orange-200 flex items-center gap-3 leading-relaxed">
                    <Flame className="w-5 h-5 text-orange-600 dark:text-orange-400 shrink-0" />
                    <span>{t('modalBasketInfo')}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                        {t('modalLabelName')}
                      </label>
                      <input
                        type="text"
                        required
                        value={basketForm.fullName}
                        onChange={(e) => setBasketForm({ ...basketForm, fullName: e.target.value })}
                        placeholder="Nama Lengkap"
                        className="w-full min-h-11 px-4 py-2.5 rounded-xl bg-white dark:bg-[#181A22] border border-black/[0.08] dark:border-white/[0.08] text-base sm:text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                        {t('modalLabelPhone')}
                      </label>
                      <input
                        type="tel"
                        required
                        value={basketForm.whatsappNumber}
                        onChange={(e) => setBasketForm({ ...basketForm, whatsappNumber: e.target.value })}
                        placeholder="0812xxxxxxx"
                        className="w-full min-h-11 px-4 py-2.5 rounded-xl bg-white dark:bg-[#181A22] border border-black/[0.08] dark:border-white/[0.08] text-base sm:text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                        {t('modalLabelIg')}
                      </label>
                      <input
                        type="text"
                        value={basketForm.instagramHandle}
                        onChange={(e) => setBasketForm({ ...basketForm, instagramHandle: e.target.value })}
                        placeholder="@username"
                        className="w-full min-h-11 px-4 py-2.5 rounded-xl bg-white dark:bg-[#181A22] border border-black/[0.08] dark:border-white/[0.08] text-base sm:text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                        {t('modalLabelPosition')}
                      </label>
                      <select
                        value={basketForm.position}
                        onChange={(e) => setBasketForm({ ...basketForm, position: e.target.value as any })}
                        className="w-full min-h-11 px-4 py-2.5 rounded-xl bg-white dark:bg-[#181A22] border border-black/[0.08] dark:border-white/[0.08] text-base sm:text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white transition-colors"
                      >
                        <option value="Casual / All-Around">Casual / All-Around (Main Santai)</option>
                        <option value="Point Guard">Point Guard (Playmaker)</option>
                        <option value="Shooting Guard">Shooting Guard (Shooter)</option>
                        <option value="Small Forward">Small Forward (Slasher)</option>
                        <option value="Power Forward">Power Forward (Rebounder)</option>
                        <option value="Center">Center (Post-up)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                      {t('modalLabelNotesBasket')}
                    </label>
                    <textarea
                      rows={2}
                      value={basketForm.notes}
                      onChange={(e) => setBasketForm({ ...basketForm, notes: e.target.value })}
                      placeholder={language === 'en' ? 'Bring friends, court requests, questions...' : 'Bawa teman, request posisi, atau pertanyaan seputar venue...'}
                      className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#181A22] border border-black/[0.08] dark:border-white/[0.08] text-base sm:text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white transition-colors"
                    />
                  </div>

                  <div className="pt-2">
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full min-h-12 py-3.5 rounded-full bg-[#111111] dark:bg-white text-white dark:text-neutral-900 font-semibold text-sm flex items-center justify-center gap-2 hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-colors disabled:opacity-50 shadow-md cursor-pointer"
                    >
                      <Flame className="w-4 h-4 text-orange-400 dark:text-orange-600 shrink-0" />
                      <span>{isSubmitting ? (language === 'en' ? 'Saving RSVP...' : 'Menyimpan RSVP...') : t('modalBtnSubmitBasket')}</span>
                    </motion.button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
