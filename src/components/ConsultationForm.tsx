import React, { useState } from 'react';
import { 
  Building2, 
  Clock, 
  Send, 
  ShieldCheck, 
  MapPin, 
  Phone, 
  Database
} from 'lucide-react';
import { submitConsultation, isSupabaseConfigured } from '../lib/supabase';
import type { ConsultationFormState } from '../types';

export const ConsultationForm: React.FC = () => {
  const [formData, setFormData] = useState<ConsultationFormState>({
    fullName: '',
    phoneNumber: '',
    email: '',
    businessName: '',
    serviceType: 'NIB_OSS',
    preferredDate: '',
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [responseStatus, setResponseStatus] = useState<{ success: boolean; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phoneNumber) {
      setResponseStatus({ success: false, message: 'Harap isi nama pemohon dan nomor WhatsApp/telepon!' });
      return;
    }

    setIsSubmitting(true);
    setResponseStatus(null);

    const res = await submitConsultation(formData);
    setIsSubmitting(false);
    setResponseStatus(res);

    if (res.success) {
      setFormData({
        fullName: '',
        phoneNumber: '',
        email: '',
        businessName: '',
        serviceType: 'NIB_OSS',
        preferredDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
        notes: ''
      });
    }
  };

  return (
    <section id="konsultasi" className="py-24 relative bg-[#08090D] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold">
            <Building2 className="w-3.5 h-3.5" />
            <span>Pelayanan Prima & Responsif</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Konsultasi & Pendampingan <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400">
              UP PMPTSP Kelurahan Bintaro
            </span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Butuh pendampingan pengurusan izin berusaha (NIB OSS), izin daerah Jakarta, atau konsultasi potensi investasi? Daftarkan jadwal konsultasi Anda langsung dengan Fauzi Bimo Nugroho.
          </p>
        </div>

        {/* 2 Column Layout: Office Info & Supabase Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Office & Guidance Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel p-8 rounded-3xl border border-white/10 space-y-6">
              
              <div className="space-y-2">
                <span className="text-[10px] uppercase font-bold text-cyan-400 tracking-wider">Lokasi Pelayanan</span>
                <h3 className="text-2xl font-bold text-white">Kantor Pelayanan Terpadu</h3>
                <p className="text-xs text-slate-400">
                  Layanan terbuka bagi seluruh warga, pelaku UMKM, maupun korporasi di wilayah Kota Administrasi Jakarta Selatan.
                </p>
              </div>

              {/* Office Details */}
              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#0C101A] border border-white/5">
                  <MapPin className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-white">UP PMPTSP Kelurahan Bintaro</div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      Jl. Bintaro Permai No. 1, RT 01 / RW 09, Kelurahan Bintaro, Kec. Pesanggrahan, Kota Administrasi Jakarta Selatan, DKI Jakarta 12330
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#0C101A] border border-white/5">
                  <Clock className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-white">Jam Operasional Pelayanan</div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      Senin - Jumat: 07:30 - 16:00 WIB <br />
                      (Hari Libur Nasional & Akhir Pekan Tutup)
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#0C101A] border border-white/5">
                  <Phone className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-white">Kontak & Asistensi Pelayanan</div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      Pelayanan terpadu ramah, transparan, dan tanpa pungutan liar (Zero Pungli).
                    </div>
                    <a
                      href="https://wa.me/6285797486934"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-xs font-semibold text-emerald-400 hover:text-emerald-300 mt-1.5 tabular-nums"
                    >
                      WhatsApp: +62 857-9748-6934
                    </a>
                  </div>
                </div>
              </div>

              {/* Database Status Card */}
              <div className="p-4 rounded-2xl bg-[#101624] border border-cyan-500/20 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Database className="w-3.5 h-3.5 text-cyan-400" />
                    Supabase Cloud Database
                  </span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    isSupabaseConfigured 
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  }`}>
                    {isSupabaseConfigured ? 'Connected' : 'Local Fallback Ready'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Semua permohonan konsultasi tersimpan aman secara terstruktur ke tabel <code>consultations</code> di Supabase.
                </p>
              </div>

            </div>
          </div>

          {/* Right Column: Interactive Consultation Booking Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl relative">
              <div className="space-y-2 mb-6">
                <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">Formulir Asistensi Resmi</span>
                <h3 className="text-xl sm:text-2xl font-bold text-white">Ajukan Janji Temu Konsultasi</h3>
                <p className="text-xs text-slate-400">
                  Lengkapi data berikut untuk mendapatkan konfirmasi jadwal pendampingan langsung oleh Fauzi Bimo Nugroho.
                </p>
              </div>

              {responseStatus && (
                <div className={`p-4 rounded-2xl mb-6 text-xs leading-relaxed ${
                  responseStatus.success 
                    ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-300' 
                    : 'bg-red-500/15 border border-red-500/30 text-red-300'
                }`}>
                  {responseStatus.message}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Nama Lengkap Pemohon *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Nama sesuai KTP"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#090C12] border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      No. WhatsApp / Telepon *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phoneNumber}
                      onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                      placeholder="0812xxxxxxxx"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#090C12] border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Email Aktif
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="nama@perusahaan.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#090C12] border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Nama Usaha / PT / CV / UMKM
                    </label>
                    <input
                      type="text"
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      placeholder="Contoh: Kopi Bintaro Sentosa"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#090C12] border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Kategori Layanan *
                    </label>
                    <select
                      value={formData.serviceType}
                      onChange={(e) => setFormData({ ...formData, serviceType: e.target.value as ConsultationFormState['serviceType'] })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#090C12] border border-white/10 text-white text-xs focus:outline-none focus:border-cyan-500 transition-colors"
                    >
                      <option value="NIB_OSS">Penerbitan NIB OSS-RBA</option>
                      <option value="IZIN_DAERAH">Izin Daerah DKI Jakarta (JAKEVO)</option>
                      <option value="KONSULTASI_INVESTASI">Fasilitasi & Peluang Investasi Bintaro</option>
                      <option value="PENDAMPINGAN_UMKM">Pendampingan Khusus Legalitas UMKM</option>
                      <option value="LAINNYA">Lain-lain / Konsultasi Regulasi Umum</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Pilihan Tanggal Konsultasi *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#090C12] border border-white/10 text-white text-xs focus:outline-none focus:border-cyan-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Rincian Kebutuhan / Pertanyaan
                  </label>
                  <textarea
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Jelaskan jenis kegiatan usaha, kendala sistem yang dihadapi, atau dokumen yang ingin dikonsultasikan..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#090C12] border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-cyan-500 via-teal-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>Mengirim Permohonan...</span>
                  ) : (
                    <>
                      <span>Kirim Jadwal Konsultasi ke Supabase</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-slate-500 text-center">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Kerahasiaan data pemohon dijamin sesuai ketentuan perundang-undangan.</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
