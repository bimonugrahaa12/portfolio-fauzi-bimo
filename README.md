# Portofolio Fauzi Bimo Nugroho — ASN DPMPTSP & Ketua Basket Rabu Bahagia

Website portofolio profesional berstandar modern (*Dribbble Wolfpixel inspired UI/UX*) yang dirancang khusus untuk **Fauzi Bimo Nugroho**, seorang Aparatur Sipil Negara (ASN) di Dinas Penanaman Modal dan Pelayanan Terpadu Satu Pintu (DPMPTSP) Provinsi DKI Jakarta yang saat ini bertugas di **UP PMPTSP Kelurahan Bintaro**, Kota Administrasi Jakarta Selatan.

---

## 🌟 Fitur Utama & Struktur Konten

1. **Header & Identitas Resmi**:
   - Status aktif ASN di UP PMPTSP Kelurahan Bintaro, Jakarta Selatan.
   - Status kepemimpinan komunitas basket **Basket Rabu Bahagia**.
   - Tautan langsung ke Instagram resmi (**[@bimonugrahaa](https://instagram.com/bimonugrahaa)**) dan GitHub (**[bimonugrahaa12](https://github.com/bimonugrahaa12)**).

2. **Pilar Kompetensi Pelayanan Terpadu**:
   - **Pelayanan Perizinan & Nonperizinan**: Pengurusan izin berusaha (NIB via OSS-RBA) maupun non-berusaha (izin lingkungan, reklame, izin operasional terpadu daerah) dalam satu sistem terintegrasi.
   - **Fasilitasi & Promosi Investasi**: Mendorong masuknya penanaman modal dan menyediakan data potensi investasi daerah kawasan Bintaro & Jakarta Selatan, yang terdokumentasi melalui portofolio web.
   - **Konsultasi & Pendampingan**: Memberikan informasi persyaratan, prosedur, regulasi, serta pendampingan langsung bagi pelaku UMKM hingga korporasi.

3. **Portofolio Pengembangan Web (Dokumentasi Investasi)**:
   - **SIP-Bintaro (Sistem Informasi Potensi Investasi Bintaro)**: Platform pemetaan zonasi & peluang investasi.
   - **Portal Asistensi NIB Digital Jakarta Selatan**: Asistensi mandiri KBLI & verifikasi OSS-RBA.
   - **Katalog Promosi Produk UMKM Kelurahan Bintaro**: Etalase digital mitra usaha binaan.

4. **Komunitas Basket: "Basket Rabu Bahagia" & Hobi Basket**:
   - Jadwal Rutin: **Setiap Hari Rabu, Jam 20:00 WIB (Jam 8 Malam)**.
   - Lokasi / Homecourt: **Lapangan The Forum Sports Hub Bintaro, Jakarta Selatan**.
   - Frekuensi: **2 sampai 3 kali dalam seminggu** menjaga kebugaran & stamina kerja.
   - Fitur Interaktif: **Formulir RSVP Main Bareng** yang langsung tersimpan ke database Supabase.

5. **Konsultasi & Booking Janji Temu Terpadu**:
   - Formulir pendaftaran konsultasi perizinan langsung di UP PMPTSP Kelurahan Bintaro.
   - Terintegrasi dengan database **Supabase** (`consultations` table).

---

## 🛠️ Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 + Custom Obsidian & Neon Accents (Wolfpixel Aesthetic)
- **Database**: Supabase (`@supabase/supabase-js`)
- **Icons**: Lucide React + Custom SVG Brand Icons
- **Repository**: Akun GitHub **[bimonugrahaa12](https://github.com/bimonugrahaa12)**

---

## 🗄️ Konfigurasi Supabase

1. Buka dashboard Supabase Anda (seperti pada tab browser `Organization x` di akun Anda).
2. Buat project baru atau pilih project yang sudah ada.
3. Masuk ke menu **SQL Editor**, buka file `supabase/schema.sql` pada repository ini, salin seluruh isinya dan jalankan (**Run**). Script ini akan membuat:
   - Tabel `consultations` (untuk janji temu perizinan)
   - Tabel `basketball_rsvps` (untuk RSVP main basket Rabu malam)
   - Tabel `testimonials` (buku tamu & ulasan)
   - Row Level Security (RLS) policies untuk keamanan akses.
4. Buka **Project Settings** -> **API**, salin **Project URL** dan **anon public key**.
5. Isi di file `.env`:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```
*(Catatan: Jika Supabase belum dikonfigurasi, sistem secara otomatis berjalan dalam mode fallback lokal yang tetap berfungsi 100% tanpa error)*

---

## 🚀 Menjalankan Proyek Lokal

```bash
# Masuk ke direktori proyek
cd portfolio-fauzi-bimo

# Install dependencies (jika baru pertama kali)
npm install

# Jalankan server development
npm run dev

# Build untuk produksi (bebas error / bug)
npm run build
```

---

## 📤 Cara Upload ke GitHub Akun `bimonugrahaa12`

Repository lokal ini sudah dikonfigurasi secara khusus dengan identitas `bimonugrahaa12` (bukan akun lama).

Untuk mengunggah:
1. Buka [GitHub](https://github.com) dengan akun **bimonugrahaa12** (seperti yang terlihat pada screenshot dashboard).
2. Buat repository baru bernama: `portfolio-fauzi-bimo` (set sebagai Public).
3. Jalankan perintah berikut di terminal:
   ```bash
   git branch -M main
   git remote add origin https://github.com/bimonugrahaa12/portfolio-fauzi-bimo.git
   git push -u origin main
   ```
Atau jalankan file skrip otomatis:
```bash
./push-to-github.bat
```
