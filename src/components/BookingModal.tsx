import React, { useState } from 'react';
import { X, Send, CheckCircle2, ShieldCheck, Flame } from 'lucide-react';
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

  if (!isOpen) return null;

  const handleConsultationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consultForm.fullName || !consultForm.phoneNumber) {
      setStatusMessage({ success: false, message: 'Harap isi nama lengkap dan nomor WhatsApp!' });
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
        preferredDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
        notes: '',
      });
    }
  };

  const handleBasketballSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!basketForm.fullName || !basketForm.whatsappNumber) {
      setStatusMessage({ success: false, message: 'Harap isi nama lengkap dan nomor WhatsApp!' });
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-[#FBFBFC] rounded-[32px] border border-black/[0.08] shadow-2xl overflow-hidden text-neutral-900 my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Close Button */}
        <div className="px-6 sm:px-8 pt-8 pb-4 flex items-center justify-between border-b border-black/[0.06]">
          <div>
            <h2 className="text-xl sm:text-2xl font-normal tracking-tight text-neutral-900 font-display">
              {activeTab === 'consultation' ? 'Jadwalkan Konsultasi Perizinan' : 'RSVP Basket Rabu Bahagia'}
            </h2>
            <p className="text-xs text-neutral-500 mt-1">
              {activeTab === 'consultation'
                ? 'UP PMPTSP Kelurahan Bintaro, Jakarta Selatan · Layanan Resmi'
                : 'The Forum Sports Hub Bintaro · Setiap Rabu 20:00 WIB'}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white border border-black/[0.08] flex items-center justify-center hover:bg-neutral-100 transition-colors"
          >
            <X className="w-5 h-5 text-neutral-700" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="px-6 sm:px-8 pt-5">
          <div className="grid grid-cols-2 p-1 rounded-2xl bg-neutral-200/60 text-xs font-semibold">
            <button
              type="button"
              onClick={() => {
                setActiveTab('consultation');
                setStatusMessage(null);
              }}
              className={`py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 ${
                activeTab === 'consultation'
                  ? 'bg-white text-neutral-900 shadow-sm'
                  : 'text-neutral-600 hover:text-black'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Konsultasi ASN DPMPTSP</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('basketball');
                setStatusMessage(null);
              }}
              className={`py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 ${
                activeTab === 'basketball'
                  ? 'bg-white text-neutral-900 shadow-sm'
                  : 'text-neutral-600 hover:text-black'
              }`}
            >
              <Flame className="w-4 h-4 text-orange-500" />
              <span>Basket Rabu Bahagia</span>
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto">
          {statusMessage && (
            <div
              className={`mb-6 p-4 rounded-2xl text-xs flex items-start gap-3 ${
                statusMessage.success
                  ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                  : 'bg-red-50 border border-red-200 text-red-800'
              }`}
            >
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              <div className="leading-relaxed font-medium">{statusMessage.message}</div>
            </div>
          )}

          {activeTab === 'consultation' ? (
            <form onSubmit={handleConsultationSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    Nama Lengkap Pemohon *
                  </label>
                  <input
                    type="text"
                    required
                    value={consultForm.fullName}
                    onChange={(e) => setConsultForm({ ...consultForm, fullName: e.target.value })}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-black/[0.08] text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    No. WhatsApp / Telepon *
                  </label>
                  <input
                    type="tel"
                    required
                    value={consultForm.phoneNumber}
                    onChange={(e) => setConsultForm({ ...consultForm, phoneNumber: e.target.value })}
                    placeholder="0812xxxxxxx"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-black/[0.08] text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={consultForm.email}
                    onChange={(e) => setConsultForm({ ...consultForm, email: e.target.value })}
                    placeholder="nama@email.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-black/[0.08] text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    Nama Usaha / PT / CV / Toko
                  </label>
                  <input
                    type="text"
                    value={consultForm.businessName}
                    onChange={(e) => setConsultForm({ ...consultForm, businessName: e.target.value })}
                    placeholder="Contoh: Kopi Bintaro Sejahtera"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-black/[0.08] text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    Kategori Layanan
                  </label>
                  <select
                    value={consultForm.serviceType}
                    onChange={(e) => setConsultForm({ ...consultForm, serviceType: e.target.value as any })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-black/[0.08] text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  >
                    <option value="NIB_OSS">NIB OSS-RBA & Izin Berusaha</option>
                    <option value="IZIN_DAERAH">Izin Daerah & Rekomendasi Teknis</option>
                    <option value="KONSULTASI_INVESTASI">Konsultasi Investasi Daerah</option>
                    <option value="PENDAMPINGAN_UMKM">Pendampingan UMKM Bintaro</option>
                    <option value="LAINNYA">Lainnya / Pertanyaan Umum</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    Rencana Tanggal Konsultasi
                  </label>
                  <input
                    type="date"
                    value={consultForm.preferredDate}
                    onChange={(e) => setConsultForm({ ...consultForm, preferredDate: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-black/[0.08] text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1">
                  Uraian Kebutuhan / Pertanyaan
                </label>
                <textarea
                  rows={3}
                  value={consultForm.notes}
                  onChange={(e) => setConsultForm({ ...consultForm, notes: e.target.value })}
                  placeholder="Jelaskan kebutuhan izin atau kendala yang dihadapi..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-black/[0.08] text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-full bg-[#111111] text-white font-medium text-sm flex items-center justify-center gap-2 hover:bg-neutral-800 transition-all disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Mengirim Data...' : 'Kirim Permohonan Konsultasi'}</span>
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleBasketballSubmit} className="space-y-4">
              <div className="p-4 rounded-2xl bg-orange-50 border border-orange-200 text-xs text-orange-950 flex items-center gap-3">
                <Flame className="w-5 h-5 text-orange-600 shrink-0" />
                <span>
                  <strong>Basket Rabu Bahagia</strong> rutin setiap Rabu malam pukul 20:00 - 22:00 WIB di The Forum Sports Hub Bintaro. Terbuka untuk semua tingkatan keahlian!
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    Nama Lengkap *
                  </label>
                  <input
                    type="text"
                    required
                    value={basketForm.fullName}
                    onChange={(e) => setBasketForm({ ...basketForm, fullName: e.target.value })}
                    placeholder="Nama Lengkap"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-black/[0.08] text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    No. WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={basketForm.whatsappNumber}
                    onChange={(e) => setBasketForm({ ...basketForm, whatsappNumber: e.target.value })}
                    placeholder="0812xxxxxxx"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-black/[0.08] text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    Username Instagram (Opsional)
                  </label>
                  <input
                    type="text"
                    value={basketForm.instagramHandle}
                    onChange={(e) => setBasketForm({ ...basketForm, instagramHandle: e.target.value })}
                    placeholder="@username"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-black/[0.08] text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    Posisi Favorit di Lapangan
                  </label>
                  <select
                    value={basketForm.position}
                    onChange={(e) => setBasketForm({ ...basketForm, position: e.target.value as any })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-black/[0.08] text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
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
                <label className="block text-xs font-medium text-neutral-700 mb-1">
                  Catatan untuk Fauzi Bimo (Opsional)
                </label>
                <textarea
                  rows={2}
                  value={basketForm.notes}
                  onChange={(e) => setBasketForm({ ...basketForm, notes: e.target.value })}
                  placeholder="Bawa teman, request posisi, atau pertanyaan seputar venue..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-black/[0.08] text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-full bg-[#111111] text-white font-medium text-sm flex items-center justify-center gap-2 hover:bg-neutral-800 transition-all disabled:opacity-50"
                >
                  <Flame className="w-4 h-4 text-orange-400" />
                  <span>{isSubmitting ? 'Menyimpan RSVP...' : 'Konfirmasi Hadir Basket Rabu Bahagia'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
