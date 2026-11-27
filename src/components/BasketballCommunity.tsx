import React, { useState } from 'react';
import { 
  Flame, 
  Calendar, 
  Clock, 
  MapPin, 
  Trophy, 
  Users, 
  Send, 
  Info
} from 'lucide-react';
import { submitBasketballRsvp } from '../lib/supabase';
import type { BasketballRsvpState } from '../types';
import { InstagramIcon } from './Icons';

export const BasketballCommunity: React.FC = () => {
  const [formData, setFormData] = useState<BasketballRsvpState>({
    fullName: '',
    whatsappNumber: '',
    instagramHandle: '',
    sessionDate: 'Rabu, 20:00 WIB (Sesi Mendatang)',
    position: 'Casual / All-Around',
    attendanceStatus: 'Hadir',
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [responseStatus, setResponseStatus] = useState<{ success: boolean; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.whatsappNumber) {
      setResponseStatus({ success: false, message: 'Harap isi nama lengkap dan nomor WhatsApp!' });
      return;
    }

    setIsSubmitting(true);
    setResponseStatus(null);

    const res = await submitBasketballRsvp(formData);
    setIsSubmitting(false);
    setResponseStatus(res);

    if (res.success) {
      setFormData({
        fullName: '',
        whatsappNumber: '',
        instagramHandle: '',
        sessionDate: 'Rabu, 20:00 WIB (Sesi Mendatang)',
        position: 'Casual / All-Around',
        attendanceStatus: 'Hadir',
        notes: ''
      });
    }
  };

  return (
    <section id="basket-rabu-bahagia" className="py-24 relative bg-[#090A0E] overflow-hidden">
      {/* Background Court Neon Glows */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-orange-600/10 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500/10 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-400 text-xs font-semibold shadow-sm">
            <Flame className="w-3.5 h-3.5 text-orange-400" />
            <span>Keseimbangan Hidup, Sportivitas & Komunitas</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Komunitas Basket: <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-yellow-400">
              Basket Rabu Bahagia
            </span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Di luar tugas kedinasan sebagai ASN, Bimo memiliki dedikasi tinggi pada olahraga basket. Dalam 1 minggu, beliau dapat menghabiskan 2 sampai 3 kali bermain basket di hari-hari tertentu dan dipercaya sebagai Ketua Komunitas "Basket Rabu Bahagia".
          </p>
        </div>

        {/* Content Grid: 2 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Community Profile & Court Info */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Main Community Card */}
            <div className="glass-panel p-8 rounded-3xl relative overflow-hidden border border-orange-500/25 glow-orange">
              {/* Top Accent Strip */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-orange-500 via-amber-400 to-yellow-500" />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-600 p-0.5 shadow-lg shadow-orange-500/25">
                    <div className="w-full h-full rounded-[14px] bg-[#140E0A] flex flex-col items-center justify-center text-white">
                      <span className="text-2xl font-black">BRB</span>
                      <span className="text-[8px] text-orange-300 font-mono tracking-widest">BINTARO</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-bold text-orange-400 tracking-wider">Komunitas Resmi</span>
                    <h3 className="text-2xl font-bold text-white">Basket Rabu Bahagia</h3>
                    <p className="text-xs text-slate-300 mt-0.5">Ketua Komunitas: <strong>Fauzi Bimo Nugroho</strong></p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-300 text-xs font-semibold self-start sm:self-auto">
                  <Trophy className="w-3.5 h-3.5 text-orange-400" />
                  <span>Rutin Setiap Pekan</span>
                </div>
              </div>

              {/* Schedule and Location Specifications */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-6">
                
                {/* Jadwal */}
                <div className="p-4 rounded-2xl bg-[#120D09]/80 border border-orange-500/15 space-y-1.5">
                  <div className="flex items-center gap-2 text-orange-400 text-xs font-bold">
                    <Calendar className="w-4 h-4" />
                    <span>Jadwal Rutin Mingguan</span>
                  </div>
                  <div className="text-base font-extrabold text-white">
                    Setiap Hari Rabu
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-300">
                    <Clock className="w-3.5 h-3.5 text-orange-400" />
                    <span>Pukul 20:00 WIB (Jam 8 Malam)</span>
                  </div>
                </div>

                {/* Lokasi */}
                <div className="p-4 rounded-2xl bg-[#120D09]/80 border border-orange-500/15 space-y-1.5">
                  <div className="flex items-center gap-2 text-orange-400 text-xs font-bold">
                    <MapPin className="w-4 h-4" />
                    <span>Homecourt & Lapangan</span>
                  </div>
                  <div className="text-base font-extrabold text-white">
                    The Forum Sports Hub
                  </div>
                  <div className="text-xs text-slate-300">
                    Bintaro, Pesanggrahan, Jakarta Selatan
                  </div>
                </div>

                {/* Frekuensi Latihan */}
                <div className="p-4 rounded-2xl bg-[#120D09]/80 border border-orange-500/15 space-y-1.5">
                  <div className="flex items-center gap-2 text-orange-400 text-xs font-bold">
                    <Flame className="w-4 h-4" />
                    <span>Frekuensi Latihan Pribadi</span>
                  </div>
                  <div className="text-base font-extrabold text-white">
                    2 Sampai 3 Kali / Minggu
                  </div>
                  <div className="text-xs text-slate-300">
                    Menjaga kebugaran fisik, refleks, dan stamina kerja.
                  </div>
                </div>

                {/* Nilai Komunitas */}
                <div className="p-4 rounded-2xl bg-[#120D09]/80 border border-orange-500/15 space-y-1.5">
                  <div className="flex items-center gap-2 text-orange-400 text-xs font-bold">
                    <Users className="w-4 h-4" />
                    <span>Suasana Permainan</span>
                  </div>
                  <div className="text-base font-extrabold text-white">
                    Fun, Sportif & Solid
                  </div>
                  <div className="text-xs text-slate-300">
                    Terbuka bagi pencinta basket di area Bintaro & Jaksel.
                  </div>
                </div>

              </div>

              {/* Bottom Quote / Instagram info */}
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs text-slate-400 italic">
                  "Kebugaran di lapangan mendukung ketajaman melayani masyarakat."
                </span>
                <a
                  href="https://www.instagram.com/bimonugrahaa?evlk=MWJ5ejNtY3FyenN6Mw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs font-bold text-orange-400 hover:text-orange-300"
                >
                  <InstagramIcon className="w-4 h-4" />
                  <span>Follow @bimonugraha</span>
                </a>
              </div>
            </div>

            {/* Quick Stats Pill Strip */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-4 rounded-2xl bg-[#130E09] border border-orange-500/20 text-center">
                <div className="text-2xl font-black text-orange-400">2-3x</div>
                <div className="text-[11px] text-slate-400 font-medium mt-1">Sesi / Minggu</div>
              </div>
              <div className="p-4 rounded-2xl bg-[#130E09] border border-orange-500/20 text-center">
                <div className="text-2xl font-black text-amber-400">20:00</div>
                <div className="text-[11px] text-slate-400 font-medium mt-1">WIB Setiap Rabu</div>
              </div>
              <div className="p-4 rounded-2xl bg-[#130E09] border border-orange-500/20 text-center">
                <div className="text-2xl font-black text-yellow-400">100%</div>
                <div className="text-[11px] text-slate-400 font-medium mt-1">Vibe Bahagia</div>
              </div>
            </div>

          </div>

          {/* Right Column: RSVP / Join Next Session Form */}
          <div className="lg:col-span-5">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl relative">
              <div className="space-y-2 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-orange-400 tracking-wider">RSVP Sesi Mendatang</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Slot Terbuka
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white">Main Bareng Rabu Bahagia</h3>
                <p className="text-xs text-slate-400">
                  Ingin gabung main bareng Bimo & teman-teman komunitas? Daftarkan nama kamu sekarang (tersimpan ke database Supabase).
                </p>
              </div>

              {responseStatus && (
                <div className={`p-4 rounded-2xl mb-5 text-xs ${
                  responseStatus.success 
                    ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-300' 
                    : 'bg-red-500/15 border border-red-500/30 text-red-300'
                }`}>
                  {responseStatus.message}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Nama Lengkap / Panggilan *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Contoh: Dimas Aditya"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#090C12] border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-orange-500 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      No. WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.whatsappNumber}
                      onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                      placeholder="0812xxxxxxxx"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#090C12] border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-orange-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Instagram Handle
                    </label>
                    <input
                      type="text"
                      value={formData.instagramHandle}
                      onChange={(e) => setFormData({ ...formData, instagramHandle: e.target.value })}
                      placeholder="@username"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#090C12] border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-orange-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Posisi Favorit di Lapangan
                  </label>
                  <select
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value as BasketballRsvpState['position'] })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#090C12] border border-white/10 text-white text-xs focus:outline-none focus:border-orange-500 transition-colors"
                  >
                    <option value="Casual / All-Around">Casual / All-Around (Bisa Main Dimana Saja)</option>
                    <option value="Point Guard">Point Guard (Playmaker)</option>
                    <option value="Shooting Guard">Shooting Guard (Shooter)</option>
                    <option value="Small Forward">Small Forward (Slasher)</option>
                    <option value="Power Forward">Power Forward (Rebounder)</option>
                    <option value="Center">Center (Post-Player)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Catatan / Pesan Tambahan
                  </label>
                  <textarea
                    rows={2}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Contoh: Datang bareng 1 teman, siap main seru!"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#090C12] border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-orange-500 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 hover:from-orange-400 hover:to-amber-400 shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>Mendaftarkan RSVP...</span>
                  ) : (
                    <>
                      <span>Konfirmasi Kehadiran Sesi Rabu</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-slate-500 text-center">
                <Info className="w-3 h-3" />
                <span>Venue: The Forum Sports Hub Bintaro • Rabu 20:00 WIB</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
