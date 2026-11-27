export interface WorkDetailData {
  id: string;
  category: string;
  year: string;
  tag: string;
  image: string;
  bgTone: string;
  externalUrl?: string;
  ctaAction: 'consultation' | 'basketball';
  title: { id: string; en: string };
  shortDesc: { id: string; en: string };
  detail: {
    id: {
      subtitle: string;
      overview: string[];
      roleTitle: string;
      roleDesc: string;
      highlightsTitle: string;
      highlights: string[];
      externalBtnLabel: string;
      ctaBtnLabel: string;
    };
    en: {
      subtitle: string;
      overview: string[];
      roleTitle: string;
      roleDesc: string;
      highlightsTitle: string;
      highlights: string[];
      externalBtnLabel: string;
      ctaBtnLabel: string;
    };
  };
}

export const worksDetailData: WorkDetailData[] = [
  {
    id: 'work-1',
    category: 'Perizinan & Digital',
    year: '2024',
    tag: 'jakevo.jakarta.go.id',
    image: '/images/jakevo-portal.jpg',
    bgTone: 'bg-[#E5ECEC] dark:bg-[#1A2222]',
    externalUrl: 'https://jakevo.jakarta.go.id',
    ctaAction: 'consultation',
    title: {
      id: 'JAKEVO — Portal Perizinan & Investasi DKI Jakarta',
      en: 'JAKEVO — Jakarta Electronic Licensing & Investment Portal',
    },
    shortDesc: {
      id: 'Sistem elektronik resmi DPMPTSP DKI Jakarta (jakevo.jakarta.go.id) untuk pengurusan perizinan, non-perizinan, dan investasi di Kelurahan Bintaro tanpa pungli.',
      en: 'Official DPMPTSP DKI Jakarta electronic system (jakevo.jakarta.go.id) powering permits, civic licensing, and investment facilitation in Bintaro.',
    },
    detail: {
      id: {
        subtitle: 'Sistem Informasi Pelayanan Perizinan & Non-Perizinan Terpadu Pemprov DKI Jakarta',
        overview: [
          'JAKEVO adalah portal resmi milik Dinas Penanaman Modal dan Pelayanan Terpadu Satu Pintu (DPMPTSP) Provinsi DKI Jakarta yang mengintegrasikan layanan pengajuan izin usaha, izin tata ruang/bangunan, serta berbagai layanan non-perizinan secara daring.',
          'Dengan JAKEVO, masyarakat dan pelaku usaha di Kelurahan Bintaro tidak lagi perlu mengantre panjang secara konvensional — seluruh berkas diverifikasi transparan hingga terbit Surat Keputusan bertanda tangan elektronik (TTE).',
        ],
        roleTitle: 'Peran & Layanan Fauzi Bimo di UP PMPTSP Kelurahan Bintaro',
        roleDesc:
          'Memimpin verifikasi berkas permohonan masuk untuk wilayah Kelurahan Bintaro, memberikan asistensi teknis langsung kepada warga yang mengalami kendala digital saat unggah dokumen, serta memastikan penyelesaian layanan tepat waktu dan 100% Bebas Pungli (Zero Pungli).',
        highlightsTitle: 'Cakupan Layanan yang Dapat Anda Akses:',
        highlights: [
          'Layanan Perizinan & Non-Perizinan tingkat kelurahan (Izin Lingkungan, Rekomendasi Teknis, SKDomisili/Pengantar Usaha).',
          'Pemantauan status pengajuan secara real-time dengan notifikasi transparan.',
          'Penerbitan dokumen legal resmi menggunakan Tanda Tangan Elektronik tersertifikasi BSrE.',
          'Asistensi konsultasi gratis tatap muka maupun online bagi UMKM dan warga Bintaro.',
        ],
        externalBtnLabel: 'Kunjungi Portal JAKEVO (jakevo.jakarta.go.id)',
        ctaBtnLabel: 'Konsultasi Perizinan Bersama Bimo',
      },
      en: {
        subtitle: 'Integrated Licensing & Non-Licensing Portal of DKI Jakarta Provincial Government',
        overview: [
          'JAKEVO is the official digital one-stop service portal managed by DPMPTSP DKI Jakarta, unifying business permits, spatial/zoning authorizations, and civic non-licensing applications online.',
          'Through JAKEVO, residents and entrepreneurs in Kelurahan Bintaro can track every verification milestone transparently until digitally signed permits are issued.',
        ],
        roleTitle: "Fauzi Bimo's Role at UP PMPTSP Kelurahan Bintaro",
        roleDesc:
          'Leading front-line administrative validation for Kelurahan Bintaro applications, providing hands-on digital submission assistance for citizens, and upholding strict 100% Zero Illegal Fees service standards.',
        highlightsTitle: 'Key Services Covered:',
        highlights: [
          'Sub-district civic licensing & non-licensing workflows (environmental clearances, technical recommendations).',
          'Real-time application tracking with automated status notifications.',
          'Legally binding permits issued via BSrE certified Digital Signatures (TTE).',
          'Dedicated free walk-in and online consultation support for Bintaro MSMEs.',
        ],
        externalBtnLabel: 'Open JAKEVO Portal (jakevo.jakarta.go.id)',
        ctaBtnLabel: 'Book Licensing Consultation',
      },
    },
  },
  {
    id: 'work-2',
    category: 'Investasi Daerah',
    year: '2024',
    tag: 'oss.go.id',
    image: '/images/oss-portal.jpg',
    bgTone: 'bg-[#F3EFE6] dark:bg-[#25221B]',
    externalUrl: 'https://oss.go.id',
    ctaAction: 'consultation',
    title: {
      id: 'OSS — Portal Penerbitan NIB & Legalitas Usaha',
      en: 'OSS — National NIB & Business Legalization Gateway',
    },
    shortDesc: {
      id: 'Sistem Perizinan Berusaha Terintegrasi Secara Elektronik (oss.go.id) untuk pendampingan penerbitan Nomor Induk Berusaha (NIB) bagi UMKM di Jakarta Selatan.',
      en: 'Risk-Based Online Single Submission system (oss.go.id) facilitating fast-track Business Identification Numbers (NIB) for MSMEs in South Jakarta.',
    },
    detail: {
      id: {
        subtitle: 'Online Single Submission Berbasis Risiko (OSS-RBA) — Kementerian Investasi / BKPM',
        overview: [
          'OSS (oss.go.id) adalah sistem perizinan berusaha terintegrasi tingkat nasional yang menerbitkan Nomor Induk Berusaha (NIB) — identitas tunggal wajib bagi seluruh pelaku usaha mikro, kecil, menengah, hingga besar di Indonesia.',
          'Melalui pendekatan berbasis risiko (OSS-RBA), pelaku usaha risiko rendah cukup mengantongi NIB yang langsung berlaku efektif sebagai izin operasional resmi tanpa proses birokrasi berbelit.',
        ],
        roleTitle: 'Pendampingan NIB & KBLI oleh UP PMPTSP Kelurahan Bintaro',
        roleDesc:
          'Mendampingi langsung pedagang, pemilik warung/kuliner, hingga startup di wilayah Bintaro dalam menentukan kode KBLI 5 digit yang paling tepat, mendaftarkan akun OSS, hingga NIB tercetak tuntas dalam hitungan menit tanpa dipungut biaya.',
        highlightsTitle: 'Manfaat Utama Legalitas NIB OSS-RBA:',
        highlights: [
          'Identitas resmi berusaha yang sekaligus berfungsi sebagai TDP, API, dan akses kepabeanan.',
          'Syarat utama pengajuan Kredit Usaha Rakyat (KUR) dan pembiayaan perbankan resmi.',
          'Akses program Sertifikasi Halal Gratis (SEHATI) dan PIRT bagi pelaku usaha kuliner/pangan.',
          'Kualifikasi mengikuti pengadaan pemerintah & e-Katalog LKPP.',
        ],
        externalBtnLabel: 'Kunjungi Portal OSS (oss.go.id)',
        ctaBtnLabel: 'Konsultasi Pembuatan NIB Gratis',
      },
      en: {
        subtitle: 'Risk-Based Online Single Submission (OSS-RBA) — Ministry of Investment / BKPM',
        overview: [
          'OSS (oss.go.id) is Indonesia’s unified national business licensing system issuing the Business Identification Number (NIB) — the single legal corporate identity for MSMEs and enterprises.',
          'Using a risk-based regulatory framework, low-risk businesses immediately receive an active NIB serving as their operational permit within minutes.',
        ],
        roleTitle: 'NIB & KBLI Assistance at UP PMPTSP Kelurahan Bintaro',
        roleDesc:
          'Guiding local merchants, culinary entrepreneurs, and creative ventures in Bintaro through selecting accurate 5-digit KBLI industry codes, OSS registration, and instant zero-fee NIB issuance.',
        highlightsTitle: 'Core Benefits of OSS-RBA NIB Compliance:',
        highlights: [
          'Single official business identity replacing legacy TDP, API, and trade registration papers.',
          'Essential prerequisite for bank financing and subsidized Micro-Business Credit (KUR).',
          'Direct eligibility for Free Halal Certification (SEHATI) and food safety clearances (PIRT).',
          'Qualified vendor entry into public procurement and LKPP e-Catalogs.',
        ],
        externalBtnLabel: 'Open OSS Portal (oss.go.id)',
        ctaBtnLabel: 'Book Free NIB Consultation',
      },
    },
  },
  {
    id: 'work-3',
    category: 'Komunitas Olahraga',
    year: '2025',
    tag: 'FIBA 3x3 & The Forum Bintaro',
    image: '/images/basket-court.jpg',
    bgTone: 'bg-[#ECE8F0] dark:bg-[#221D28]',
    externalUrl: 'https://play.fiba3x3.com',
    ctaAction: 'basketball',
    title: {
      id: 'FIBA 3x3 & Basket Rabu Bahagia Hub',
      en: 'FIBA 3x3 & Basket Rabu Bahagia Hub',
    },
    shortDesc: {
      id: 'Rekam jejak atlet resmi FIBA 3x3 (Kapolri Cup & Mandiri SSS 3x3) serta komunitas basket mingguan 150+ anggota di The Forum Sports Hub Bintaro.',
      en: 'Official FIBA 3x3 registered athlete record (Kapolri Cup & Mandiri SSS 3x3) alongside a 150+ member weekly basketball hub at The Forum Bintaro.',
    },
    detail: {
      id: {
        subtitle: 'Rekam Jejak Atlet FIBA 3x3 Indonesia & Komunitas Olahraga Jakarta Selatan',
        overview: [
          'Fauzi Bimo Nugroho merupakan atlet bola basket 3x3 aktif yang terdaftar resmi di direktori FIBA 3x3 (play.fiba3x3.com), dengan pengalaman berlaga di turnamen nasional bergengsi seperti Kapolri 3x3 Basketball Cup (2023 & 2025) dan Mandiri SSS 3x3 Indonesia Tournament membela tim MI FAMILIA INA dan KONCOKU INA.',
          'Semangat sportivitas dari arena 3x3 tersebut disalurkan melalui kepemimpinannya sebagai Ketua Komunitas Basket Mi Familia dan Basket Rabu Bahagia di The Forum Sports Hub Bintaro — wadah latihan rutin, mini-turnamen, dan silaturahmi sehat bagi 150+ aparatur, pelaku usaha, dan warga sekitar.',
        ],
        roleTitle: 'Aktivitas & Jadwal Rutin Komunitas',
        roleDesc:
          'Mengkoordinasikan sesi basket inklusif setiap hari Rabu malam pukul 20:00 – 22:00 WIB di lapangan indoor The Forum Sports Hub Bintaro. Terbuka untuk semua level kemampuan, lengkap dengan pemanasan terstruktur, drill 3x3, dan rotasi game 5-on-5 yang adil.',
        highlightsTitle: 'Pencapaian & Program Utama:',
        highlights: [
          'Atlet Terdaftar Resmi FIBA 3x3 (play.fiba3x3.com) — Kategori Open Men.',
          'Partisipan Kapolri 3x3 Basketball Cup (2023 & 2025) & Mandiri SSS 3x3 Indonesia (Java Circuit).',
          'Komunitas aktif 150+ anggota dari berbagai profesi di Jakarta Selatan & Bintaro.',
          'Sistem RSVP online untuk menjaga kuota dan kenyamanan rotasi lapangan setiap Rabu malam.',
        ],
        externalBtnLabel: 'Lihat Direktori FIBA 3x3 (play.fiba3x3.com)',
        ctaBtnLabel: 'RSVP Ikut Basket Rabu Bahagia',
      },
      en: {
        subtitle: 'Official FIBA 3x3 Basketball Athlete & South Jakarta Sports Community Hub',
        overview: [
          'Fauzi Bimo Nugroho is an officially registered 3x3 basketball player on FIBA 3x3 (play.fiba3x3.com), competing in sanctioned Indonesian tournaments including the Kapolri 3x3 Basketball Cup (2023 & 2025) and Mandiri SSS 3x3 Indonesia Tournament for MI FAMILIA INA and KONCOKU INA.',
          'Channeling that competitive passion into community leadership, he serves as Chairman of the Mi Familia and Basket Rabu Bahagia basketball communities at The Forum Sports Hub Bintaro — uniting 150+ civil servants, entrepreneurs, and local athletes every week.',
        ],
        roleTitle: 'Community Activities & Weekly Schedule',
        roleDesc:
          'Coordinating inclusive basketball sessions every Wednesday night from 20:00 to 22:00 WIB at The Forum Sports Hub Bintaro indoor arena. Open to all skill levels with structured warm-ups, 3x3 drills, and balanced 5-on-5 rotations.',
        highlightsTitle: 'Key Highlights & Programs:',
        highlights: [
          'Officially Registered FIBA 3x3 Athlete (play.fiba3x3.com) — Open Men Division.',
          'Participant at Kapolri 3x3 Basketball Cup (2023 & 2025) & Mandiri SSS 3x3 Indonesia.',
          'Active 150+ member fellowship network across South Jakarta and Bintaro.',
          'Organized online RSVP tracking to ensure optimal court rotation each Wednesday.',
        ],
        externalBtnLabel: 'Explore FIBA 3x3 Play (play.fiba3x3.com)',
        ctaBtnLabel: 'RSVP for Wednesday Basketball',
      },
    },
  },
];
