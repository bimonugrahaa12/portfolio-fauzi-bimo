<div align="center">

# Fauzi Bimo Nugroho — Personal Portfolio

**Aparatur Sipil Negara (ASN) DPMPTSP Provinsi DKI Jakarta · Atlet Terdaftar FIBA 3x3 · Ketua Komunitas Basket *Mi Familia* & *Basket Rabu Bahagia***

Website portofolio dwibahasa (**ID / EN**) dengan dukungan *Dark Mode* dan animasi pegas interaktif (*Motion*), menampilkan rekam jejak pelayanan publik terpadu di **UP PMPTSP Kelurahan Bintaro** serta kiprah kompetitif & komunitas di dunia bola basket Indonesia.

<p>
  <img src=".github/badges/react.svg" alt="React 19" height="26" />
  <img src=".github/badges/typescript.svg" alt="TypeScript 7.0" height="26" />
  <img src=".github/badges/vite.svg" alt="Vite 8.3" height="26" />
  <img src=".github/badges/tailwind.svg" alt="Tailwind CSS v4" height="26" />
  <img src=".github/badges/motion.svg" alt="Motion v14" height="26" />
  <img src=".github/badges/supabase.svg" alt="Supabase Postgres" height="26" />
  <img src=".github/badges/bilingual.svg" alt="Bilingual ID EN" height="26" />
  <img src=".github/badges/theme.svg" alt="Light and Dark Mode" height="26" />
</p>

<p>
  <a href="https://portfolio-fauzi-bimo.vercel.app"><strong>🌐 Live Website</strong></a> ·
  <a href="#profil-singkat">Profil</a> ·
  <a href="#sorotan-visual">Sorotan Visual</a> ·
  <a href="#fitur-utama">Fitur Utama</a> ·
  <a href="#tech-stack">Tech Stack</a> ·
  <a href="#struktur-direktori">Struktur Direktori</a> ·
  <a href="#instalasi-lokal">Instalasi Lokal</a> ·
  <a href="#tautan-resmi">Kontak</a>
</p>

</div>

---

## Profil Singkat

| Aspek | Keterangan |
| :--- | :--- |
| **Nama Lengkap** | **Fauzi Bimo Nugroho** |
| **Instansi & Unit Tugas** | ASN DPMPTSP Provinsi DKI Jakarta · **UP PMPTSP Kelurahan Bintaro**, Jakarta Selatan *(Maret 2018 — Sekarang)* |
| **Fokus Layanan Publik** | Perizinan & non-perizinan terpadu (**JAKEVO**), penerbitan NIB berbasis risiko (**OSS-RBA**), serta fasilitasi investasi daerah (*Zero Pungli*) |
| **Kiprah Olahraga** | Atlet Basket Terdaftar **FIBA 3x3** — Kapolri 3x3 Cup (2023 & 2025) & Mandiri SSS 3x3 bersama tim *MI FAMILIA INA* dan *KONCOKU INA* |
| **Kepemimpinan Komunitas** | **Ketua Komunitas Basket *Mi Familia* dan *Basket Rabu Bahagia*** (150+ anggota aktif) setiap Rabu 20:00–22:00 WIB di **The Forum Sports Hub Bintaro** |

---

## Sorotan Visual

<table>
  <tr>
    <td width="33%" align="center">
      <img src="public/images/jakevo-portal.jpg" alt="Portal JAKEVO DPMPTSP DKI Jakarta" width="100%" />
      <br />
      <sub><strong>JAKEVO Portal</strong><br />Pelayanan perizinan & non-perizinan DKI Jakarta (<code>jakevo.jakarta.go.id</code>)</sub>
    </td>
    <td width="33%" align="center">
      <img src="public/images/oss-portal.jpg" alt="Portal OSS-RBA BKPM" width="100%" />
      <br />
      <sub><strong>OSS-RBA Gateway</strong><br />Pendampingan NIB & KBLI bagi UMKM Jakarta Selatan (<code>oss.go.id</code>)</sub>
    </td>
    <td width="33%" align="center">
      <img src="public/images/fiba-3x3-match.jpg" alt="Pertandingan FIBA 3x3" width="100%" />
      <br />
      <sub><strong>FIBA 3x3 & Komunitas</strong><br />Rekam jejak turnamen resmi 3x3 & Basket Rabu Bahagia Hub</sub>
    </td>
  </tr>
</table>

<details>
<summary>Lihat dokumentasi aset foto lainnya di repository</summary>
<br />
<table>
  <tr>
    <td width="33%" align="center">
      <img src="public/images/asn-balaikota.jpg" alt="ASN DPMPTSP Provinsi DKI Jakarta" width="100%" />
      <br />
      <sub><strong>Prestasi ASN</strong> — Layanan Prima & IKM UP PMPTSP</sub>
    </td>
    <td width="33%" align="center">
      <img src="public/images/basket-court.jpg" alt="Lapangan Basket Indoor The Forum Bintaro" width="100%" />
      <br />
      <sub><strong>Homecourt</strong> — The Forum Sports Hub Bintaro</sub>
    </td>
    <td width="33%" align="center">
      <img src="public/images/article-basket-cover.jpg" alt="Panduan Basket & Komunitas" width="100%" />
      <br />
      <sub><strong>Panduan & Wawasan</strong> — Artikel edukasi layanan & olahraga</sub>
    </td>
  </tr>
</table>
</details>

---

## Fitur Utama

Aplikasi dirancang sebagai *single-page showcase* bertema editorial minimalis (*off-white* `#F7F7F8` & *obsidian dark mode* `#0A0B0E`) dengan pengalaman interaktif di setiap bagian:

| Section | Komponen Utama | Fungsionalitas |
| :--- | :--- | :--- |
| **Navbar & Controls** | `Navbar.tsx`, `ScrollProgress.tsx` | Navigasi *smooth scroll* dengan pill animasi, pengalih bahasa **ID \| EN** (`AppContext`), dan pengalih tema **Light / Dark**. |
| **Hero** | `Hero.tsx` | Counter capaian (`+200` Mitra & `+50` Inisiatif), tipografi display *Syne* + *Plus Jakarta Sans*, badge lokasi tugas Bintaro, dan tombol CTA ke **Konsultasi Perizinan** maupun **RSVP Basket**. |
| **Tentang Saya** | `AboutMe.tsx`, `FormattedText.tsx` | Bento grid naratif mencakup metrik efisiensi **120%** (*Survei IKM 2024*), pengalaman **8+ tahun** di DPMPTSP, dan pencapaian FIBA 3x3 (*MI FAMILIA INA* & *KONCOKU INA*). |
| **Prestasi ASN & Basket** | `ShowcaseCards.tsx`, `AchievementModal.tsx` | Etalase prestasi resmi ASN & Bola Basket dengan filter kategori (**Semua**, **Prestasi ASN**, **Prestasi Basket**) serta modal rincian capaian. |
| **Perjalanan Dedikasi** | `JourneyTimeline.tsx` | Linimasa model *accordion* dari pengabdian UP PMPTSP Kel. Bintaro & DPMPTSP DKI Jakarta (**Maret 2018 — Sekarang / Nov 2026**), atlet FIBA 3x3, The Forum Bintaro, hingga OSIS SMPN 10 Depok (2010–2011). |
| **Banner Konsultasi** | `ConsultationBanner.tsx` | Sorotan komitmen pelayanan **Zero Pungli** (bebas pungutan liar) dengan akses cepat penjadwalan konsultasi gratis. |
| **Portofolio & Inovasi** | `LatestWorks.tsx`, `WorkDetailModal.tsx` | Portofolio interaktif berfilter (**Perizinan & Digital**, **Investasi Daerah**, **Komunitas Olahraga**) lengkap dengan modal detail peran, highlight layanan, dan tautan portal resmi. |
| **Panduan & Wawasan** | `InsightsBlog.tsx`, `ArticleModal.tsx` | 3 artikel edukasi dwibahasa lengkap (*JAKEVO*, *NIB OSS-RBA*, serta *FIBA 3x3 & Basket Rabu Bahagia*) dengan tata letak baca dan langkah terstruktur. |
| **Booking & RSVP Modal** | `BookingModal.tsx`, `supabase.ts` | Formulir dua tab (**Konsultasi ASN DPMPTSP** & **RSVP Basket Rabu Bahagia**) yang terhubung ke tabel Supabase dan otomatis fallback ke `localStorage` saat mode offline. |
| **Footer** | `Footer.tsx`, `Icons.tsx` | Salin alamat email sekali klik dengan toast konfirmasi (`bimonugroho.12jan@gmail.com`) serta tautan ke FIBA 3x3, X, Instagram, dan GitHub. |

---

## Tech Stack

| Kategori | Teknologi | Versi / Catatan |
| :--- | :--- | :--- |
| **UI Framework** | React + TypeScript | `react` `^19.3.1`, `typescript` `~7.0.2` |
| **Build Tool** | Vite | `vite` `^8.3.6`, `@vitejs/plugin-react` `^6.1.2` |
| **Styling & Typography** | Tailwind CSS v4 | `@tailwindcss/vite` `^4.3.5` + *Plus Jakarta Sans* & *Syne* |
| **Motion & Interactions** | Motion | `motion` `^14.14.0` (*scroll animations, layoutId pills, ripple click*) |
| **Backend & Database** | Supabase | `@supabase/supabase-js` `^2.119.2` + `localStorage` fallback |
| **Icons & Linting** | Lucide React & Oxlint | `lucide-react` `^1.78.0`, `oxlint` `^1.90.0` |

---

## Struktur Direktori

```text
portfolio-fauzi-bimo/
├── public/
│   ├── images/                  # Foto asli aset portofolio, prestasi & sampul artikel
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/              # Komponen UI (Navbar, Hero, AboutMe, ShowcaseCards, Modals, dll.)
│   ├── context/                 # State global dwibahasa ID/EN & Light/Dark theme
│   │   ├── AppContext.tsx
│   │   ├── contextDefinition.ts
│   │   ├── translations.ts
│   │   ├── useApp.ts
│   │   └── index.ts
│   ├── data/                    # Konten terstruktur dwibahasa
│   │   ├── achievements.ts      # Data prestasi default ASN & Bola Basket
│   │   ├── articles.ts          # Konten lengkap 3 artikel panduan layanan & basket
│   │   └── works.ts             # Detail proyek JAKEVO, OSS-RBA, & FIBA 3x3 Hub
│   ├── lib/
│   │   ├── notifications.ts     # Notifikasi email otomatis ke Gmail via Web3Forms
│   │   └── supabase.ts          # Client Supabase + penyimpanan lokal fallback
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── supabase/
│   └── schema.sql               # Skema tabel consultations, basketball_rsvps, & testimonials + RLS
├── .env.example                 # Template variabel environment Supabase
├── index.html
├── package.json
└── vite.config.ts
```

---

## Instalasi Lokal

### 1. Prasyarat
- **Node.js** (disarankan v20+) dan **npm**

### 2. Clone & Install
```bash
git clone https://github.com/bimonugrahaa12/portfolio-fauzi-bimo.git
cd portfolio-fauzi-bimo
npm install
```

### 3. Konfigurasi Database Supabase (Opsional)

> [!NOTE]
> Website tetap berjalan **100% normal tanpa konfigurasi Supabase** karena formulir konsultasi dan RSVP otomatis menggunakan mode penyimpanan lokal (`localStorage`) sebagai fallback.

Untuk mengaktifkan sinkronisasi database cloud:
1. Salin file `.env.example` menjadi `.env`:
   ```bash
   cp .env.example .env
   ```
2. Buka dashboard proyek Anda di [Supabase](https://supabase.com), masuk ke **SQL Editor**, lalu jalankan seluruh isi skrip [`supabase/schema.sql`](supabase/schema.sql) untuk membuat tabel `consultations`, `basketball_rsvps`, dan `testimonials` beserta kebijakan *Row Level Security (RLS)*.
3. Ambil **Project URL** dan **anon public / publishable key** dari menu **Project Settings -> API**, lalu isi ke `.env` *(opsional tambahkan `VITE_WEB3FORMS_ACCESS_KEY` dari [Web3Forms](https://web3forms.com) untuk notifikasi email langsung ke Gmail)*:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   VITE_WEB3FORMS_ACCESS_KEY=your-web3forms-access-key-here
   ```

### 4. Perintah Pengembangan & Build

| Perintah | Fungsi |
| :--- | :--- |
| `npm run dev` | Menjalankan server pengembangan Vite (`http://localhost:5173`) |
| `npm run lint` | Menjalankan pemeriksaan kode menggunakan `oxlint` |
| `npm run build` | Type-check TypeScript (`tsc -b`) sekaligus bundle produksi Vite ke `dist/` |
| `npm run preview` | Menjalankan pratinjau hasil build produksi secara lokal |

---

## Tautan Resmi

- **Website Resmi**: [portfolio-fauzi-bimo.vercel.app](https://portfolio-fauzi-bimo.vercel.app)
- **Email**: [`bimonugroho.12jan@gmail.com`](mailto:bimonugroho.12jan@gmail.com)
- **Direktori Atlet FIBA 3x3**: [play.fiba3x3.com](https://play.fiba3x3.com)
- **X (Twitter)**: [@bimonugrahaaaa](https://x.com/bimonugrahaaaa?s=11&t=LlUKo54CQzrPKC9j6VVSng)
- **Instagram**: [@bimonugraha](https://www.instagram.com/bimonugrahaa?evlk=MWJ5ejNtY3FyenN6Mw==)
- **GitHub**: [@bimonugrahaa12](https://github.com/bimonugrahaa12)
- **Layanan Publik DKI Jakarta**: [jakevo.jakarta.go.id](https://jakevo.jakarta.go.id) · [oss.go.id](https://oss.go.id)

---

<div align="center">
  <sub>© 2026 Fauzi Bimo Nugroho · UP PMPTSP Kelurahan Bintaro, DPMPTSP Provinsi DKI Jakarta & Ketua Komunitas Basket *Mi Familia* dan *Basket Rabu Bahagia*</sub>
</div>
