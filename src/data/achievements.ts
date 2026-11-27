export type AchievementCategory = 'asn' | 'basketball';

export interface AchievementItem {
  id: string;
  category: AchievementCategory;
  year: string;
  image: string;
  bgColor: string;
  url?: string;
  badge: { id: string; en: string };
  issuer: { id: string; en: string };
  title: { id: string; en: string };
  subtitle: { id: string; en: string };
  details: { id: string[]; en: string[] };
}

export const defaultAchievements: AchievementItem[] = [
  {
    id: 'ach-asn-1',
    category: 'asn',
    year: '2018 — 2026',
    image: '/images/asn-balaikota.jpg',
    bgColor: 'bg-[#EDE7DE] dark:bg-[#1D1E26]',
    url: 'https://jakevo.jakarta.go.id',
    badge: {
      id: 'Prestasi ASN · DPMPTSP',
      en: 'Civil Service · DPMPTSP',
    },
    issuer: {
      id: 'DPMPTSP Provinsi DKI Jakarta · UP PMPTSP Kel. Bintaro',
      en: 'DPMPTSP DKI Jakarta · UP PMPTSP Bintaro',
    },
    title: {
      id: 'Layanan Prima & Akselerasi Indeks Kepuasan Masyarakat (IKM)',
      en: 'Public Service Excellence & IKM Satisfaction Acceleration',
    },
    subtitle: {
      id: 'Dedikasi 8+ tahun pelayanan terpadu Zero Pungli dengan peningkatan efisiensi pemrosesan perizinan OSS-RBA & JAKEVO hingga 120%.',
      en: '8+ years of Zero Illegal Fees integrated public service achieving 120% faster OSS-RBA & JAKEVO permit facilitation.',
    },
    details: {
      id: [
        'Mengabdi aktif sebagai ASN di DPMPTSP Provinsi DKI Jakarta dan UP PMPTSP Kelurahan Bintaro sejak Maret 2018 hingga saat ini (November 2026).',
        'Mendorong peningkatan efisiensi waktu pemrosesan perizinan usaha dan pendampingan legalitas OSS-RBA / JAKEVO hingga 120% berdasarkan evaluasi layanan tingkat kelurahan.',
        'Menjalankan klinik jemput bola Nomor Induk Berusaha (NIB) gratis bagi pelaku UMKM kuliner dan wirausaha kreatif di wilayah Bintaro dengan prinsip Zero Pungli.',
      ],
      en: [
        'Actively serving as Civil Servant (ASN) at DPMPTSP DKI Jakarta and UP PMPTSP Kelurahan Bintaro from March 2018 through November 2026.',
        'Delivered a 120% efficiency boost in sub-district business permit processing and OSS-RBA / JAKEVO legal compliance guidance.',
        'Spearheaded free grassroots NIB legal clinics for local MSMEs and culinary entrepreneurs in Bintaro under strict Zero Illegal Fees standards.',
      ],
    },
  },
  {
    id: 'ach-basket-1',
    category: 'basketball',
    year: '2023 & 2025',
    image: '/images/fiba-3x3-match.jpg',
    bgColor: 'bg-[#ECE8E2] dark:bg-[#20222B]',
    url: 'https://play.fiba3x3.com',
    badge: {
      id: 'Prestasi Basket · FIBA 3x3',
      en: 'Basketball · FIBA 3x3',
    },
    issuer: {
      id: 'FIBA 3x3 Official (play.fiba3x3.com)',
      en: 'FIBA 3x3 Official (play.fiba3x3.com)',
    },
    title: {
      id: 'Atlet Nasional Terdaftar FIBA 3x3 — Kapolri Cup & Mandiri SSS 3x3',
      en: 'FIBA 3x3 Registered Athlete — Kapolri Cup & Mandiri SSS 3x3',
    },
    subtitle: {
      id: 'Berlaga pada kompetisi resmi terakreditasi FIBA 3x3 kategori Open Men membela tim MI FAMILIA INA dan KONCOKU INA di kancah turnamen 3x3 Indonesia.',
      en: 'Competed in FIBA 3x3 sanctioned national Open Men tournaments representing Indonesian squads MI FAMILIA INA and KONCOKU INA.',
    },
    details: {
      id: [
        'Terdaftar resmi di sistem direktori atlet internasional FIBA 3x3 (play.fiba3x3.com) atas nama Fauzi Bimo Nugroho.',
        'Berpartisipasi aktif di turnamen bergengsi Kapolri 3x3 Basketball Cup edisi 2023 & 2025 (kategori Open Men / Umum).',
        'Berkompetisi pada Mandiri SSS 3x3 Indonesia Tournament (Sirkuit Pulau Jawa 2025) membela tim MI FAMILIA INA dan KONCOKU INA.',
      ],
      en: [
        'Officially listed in the global FIBA 3x3 player directory (play.fiba3x3.com) as Fauzi Bimo Nugroho.',
        'Competed in the prestigious Kapolri 3x3 Basketball Cup (2023 & 2025 editions) in the Open Men category.',
        'Participated in the Mandiri SSS 3x3 Indonesia Tournament (2025 Java Island Circuit) representing MI FAMILIA INA and KONCOKU INA.',
      ],
    },
  },
  {
    id: 'ach-basket-2',
    category: 'basketball',
    year: '2022 — 2026',
    image: '/images/basket-hoop.jpg',
    bgColor: 'bg-[#F2EFE9] dark:bg-[#1E1B18]',
    badge: {
      id: 'Prestasi Basket · Komunitas',
      en: 'Basketball · Leadership',
    },
    issuer: {
      id: 'The Forum Sports Hub Bintaro, Jakarta Selatan',
      en: 'The Forum Sports Hub Bintaro, South Jakarta',
    },
    title: {
      id: 'Ketua Komunitas Basket Mi Familia & Basket Rabu Bahagia',
      en: 'Chairman of Mi Familia & Basket Rabu Bahagia Communities',
    },
    subtitle: {
      id: 'Memimpin komunitas basket Mi Familia dan Basket Rabu Bahagia (150+ anggota aktif) serta penyelenggaraan mini-turnamen 3x3 & 5-on-5 di Bintaro.',
      en: 'Leading the Mi Familia and Basket Rabu Bahagia communities (150+ active members) hosting regular 3x3 & 5-on-5 mini-tournaments in South Jakarta.',
    },
    details: {
      id: [
        'Menjabat sebagai Ketua Komunitas Basket Mi Familia dan Basket Rabu Bahagia dengan menaungi 150+ pemain aktif di The Forum Sports Hub Bintaro.',
        'Menyelenggarakan pertandingan persahabatan dan mini-turnamen format 3x3 maupun 5-on-5 yang mempertemukan aparatur, pengusaha, dan warga.',
        'Melanjutkan rekam jejak penggerak kebugaran jasmani sejak menjabat di OSIS SMPN 10 Depok Seksi Kesegaran Jasmani & Daya Kreasi (2010–2011).',
      ],
      en: [
        'Serving as Chairman of the Mi Familia and Basket Rabu Bahagia basketball communities, leading 150+ active players at The Forum Sports Hub Bintaro.',
        'Organizes recurring friendly scrimmages and 3x3 & 5-on-5 mini-tournaments bridging civil servants, entrepreneurs, and local residents.',
        'Carries forward early athletic leadership roots from serving on the Student Council Physical Fitness & Creativity division at SMPN 10 Depok (2010–2011).',
      ],
    },
  },
];
