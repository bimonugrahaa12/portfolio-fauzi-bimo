export interface ArticleSection {
  heading: string;
  paragraphs?: string[];
  steps?: { number: string; title: string; desc: string }[];
  bullets?: string[];
  callout?: {
    type: 'official' | 'tip' | 'info';
    title: string;
    text: string;
  };
}

export interface ArticleData {
  id: string;
  tag: string;
  category: { id: string; en: string };
  date: string;
  readTime: string;
  image: string;
  externalUrl?: string;
  externalLabel?: { id: string; en: string };
  ctaAction?: 'consultation' | 'basketball';
  title: { id: string; en: string };
  excerpt: { id: string; en: string };
  author: {
    name: string;
    role: { id: string; en: string };
    avatarText: string;
  };
  content: {
    id: {
      intro: string[];
      sections: ArticleSection[];
      conclusion: string;
    };
    en: {
      intro: string[];
      sections: ArticleSection[];
      conclusion: string;
    };
  };
}

export const articlesData: ArticleData[] = [
  {
    id: 'article-1',
    tag: 'JAKEVO Portal',
    category: {
      id: 'Perizinan & Layanan Publik',
      en: 'Civic Licensing & Public Service',
    },
    date: '15 Mar 2024',
    readTime: '5 min read',
    image: '/images/article-jakevo-cover.jpg',
    externalUrl: 'https://jakevo.jakarta.go.id',
    externalLabel: {
      id: 'Kunjungi Portal JAKEVO',
      en: 'Open JAKEVO Portal',
    },
    ctaAction: 'consultation',
    title: {
      id: 'Panduan Lengkap Pengurusan Izin Usaha & Non-Perizinan via JAKEVO',
      en: 'Complete Guide to Business & Civic Permits via the Official JAKEVO Portal',
    },
    excerpt: {
      id: 'Pelajari alur pengajuan izin lingkungan, tata ruang, dan rekomendasi teknis di Kelurahan Bintaro secara mandiri, transparan, dan tanpa perantara.',
      en: 'Learn how to submit civic permits, zoning compliance, and technical recommendations in Bintaro independently, transparently, and fee-free.',
    },
    author: {
      name: 'Fauzi Bimo Nugroho',
      role: {
        id: 'ASN UP PMPTSP Kelurahan Bintaro, DPMPTSP DKI Jakarta',
        en: 'Civil Servant at UP PMPTSP Bintaro, DPMPTSP DKI Jakarta',
      },
      avatarText: 'FB',
    },
    content: {
      id: {
        intro: [
          'JAKEVO (Jakarta Electronic Voucher & One-Stop System) adalah platform resmi pelayanan perizinan dan non-perizinan milik Pemerintah Provinsi DKI Jakarta di bawah naungan Dinas Penanaman Modal dan Pelayanan Terpadu Satu Pintu (DPMPTSP).',
          'Sebagai aparatur di UP PMPTSP Kelurahan Bintaro, kami memastikan setiap warga dan pelaku usaha di wilayah Jakarta Selatan dapat mengajukan dokumen legalitas dengan mudah, cepat, dan 100% bebas dari pungutan liar (Zero Pungli).',
        ],
        sections: [
          {
            heading: '1. Persiapan Dokumen Pendukung',
            paragraphs: [
              'Sebelum mengakses portal jakevo.jakarta.go.id, pastikan Anda telah menyiapkan dokumen administratif dalam format digital (PDF atau JPG beresolusi jelas):',
            ],
            bullets: [
              'Kartu Tanda Penduduk (KTP) pemohon atau penanggung jawab usaha.',
              'Nomor Pokok Wajib Pajak (NPWP) aktif pribadi atau badan usaha.',
              'Bukti kepemilikan atau sewa tempat usaha/domisili (PBB-P2, Sertifikat Tanah, atau Surat Perjanjian Sewa).',
              'Foto lokasi tampak depan dan denah ruangan tempat kegiatan usaha/kegiatan.',
            ],
          },
          {
            heading: '2. Tahapan Alur Pengajuan di JAKEVO',
            steps: [
              {
                number: '01',
                title: 'Buat Akun & Login di jakevo.jakarta.go.id',
                desc: 'Daftarkan akun perorangan atau badan usaha menggunakan NIK dan email aktif. Verifikasi tautan aktivasi yang dikirimkan ke kotak masuk email Anda.',
              },
              {
                number: '02',
                title: 'Pilih Layanan & UP PMPTSP Kelurahan Bintaro',
                desc: 'Pilih modul "Perizinan & Non-Perizinan", lalu tentukan jenis perizinan yang dibutuhkan serta pilih unit pelayanan tujuan (UP PMPTSP Kelurahan Bintaro).',
              },
              {
                number: '03',
                title: 'Pengisian Formulir & Unggah Berkas',
                desc: 'Lengkapi kuesioner elektronik, data lokasi, serta unggah dokumen persyaratan yang diminta sistem sesuai checklist regulasi teknis.',
              },
              {
                number: '04',
                title: 'Verifikasi Petugas & Tanda Tangan Elektronik (TTE)',
                desc: 'Petugas kami di loket Bintaro akan memvalidasi berkas secara daring. Jika disetujui, SK Izin bertanda tangan elektronik (BSrE) langsung terbit dan dapat diunduh tanpa harus datang ke kantor.',
              },
            ],
          },
          {
            heading: '3. Jaminan Kualitas Pelayanan di UP PMPTSP Kelurahan Bintaro',
            callout: {
              type: 'official',
              title: 'Komitmen Pelayanan Zero Pungli',
              text: 'Seluruh proses pelayanan perizinan dan pendampingan di UP PMPTSP Kelurahan Bintaro tidak dipungut biaya apapun (bebas retribusi liar). Jika Anda menemui kendala digital dalam pengisian formulir, loket kami siap melayani asistensi tatap muka.',
            },
            paragraphs: [
              'Bagi pengusaha pemula atau lansia yang memerlukan asistensi teknis, kami membuka sesi konsultasi langsung di loket UP PMPTSP Kelurahan Bintaro pada jam kerja (Senin - Jumat, 07:30 - 16:00 WIB).',
            ],
          },
        ],
        conclusion:
          'Kemudahan perizinan adalah kunci utama kemakmuran iklim usaha di Jakarta Selatan. Manfaatkan portal JAKEVO sekarang atau jadwalkan konsultasi langsung bersama saya untuk bimbingan perizinan usaha Anda.',
      },
      en: {
        intro: [
          'JAKEVO is the official electronic one-stop licensing portal operated by the Provincial Government of DKI Jakarta under the Investment and One-Stop Integrated Services Agency (DPMPTSP).',
          'At the UP PMPTSP Kelurahan Bintaro sub-district service unit, our mission is to ensure every resident and entrepreneur in South Jakarta can acquire civic licenses swiftly, transparently, and with zero illegal administrative fees.',
        ],
        sections: [
          {
            heading: '1. Administrative Document Preparation',
            paragraphs: [
              'Before starting your application at jakevo.jakarta.go.id, ensure you have digitized the necessary supporting files (clear PDF or JPG format):',
            ],
            bullets: [
              'National Identity Card (KTP) of the applicant or legal representative.',
              'Active Taxpayer Identification Number (NPWP).',
              'Proof of property ownership or rental agreement (PBB-P2 tax receipt or lease contract).',
              'Photographs of the premises front view and internal layout.',
            ],
          },
          {
            heading: '2. Step-by-Step Submission Workflow',
            steps: [
              {
                number: '01',
                title: 'Account Registration & Verification',
                desc: 'Register an account on jakevo.jakarta.go.id using your national ID and valid email address, then confirm the verification link.',
              },
              {
                number: '02',
                title: 'Service Selection & Destination Unit',
                desc: 'Choose "Perizinan & Non-Perizinan", locate the required permit type, and designate UP PMPTSP Kelurahan Bintaro as the reviewing unit.',
              },
              {
                number: '03',
                title: 'Form Submission & Document Upload',
                desc: 'Fill out the digital parameters, specify geographic coordinates, and upload all requisite files matching the statutory checklist.',
              },
              {
                number: '04',
                title: 'Administrative Validation & Digital Signature (TTE)',
                desc: 'Our Bintaro officers review the data online. Once verified, the digitally signed license is immediately issued for download.',
              },
            ],
          },
          {
            heading: '3. Service Assurance at UP PMPTSP Kelurahan Bintaro',
            callout: {
              type: 'official',
              title: 'Zero Illegal Fees Guarantee',
              text: 'All licensing assistance and verification services at UP PMPTSP Kelurahan Bintaro are completely fee-free. Our on-site service counter is equipped to assist citizens encountering digital platform hurdles.',
            },
            paragraphs: [
              'For early-stage entrepreneurs or citizens needing hands-on guidance, walk-in consultation hours run Monday through Friday from 07:30 to 16:00 WIB at the Bintaro sub-district office.',
            ],
          },
        ],
        conclusion:
          'Streamlined licensing is the foundation of economic vitality in South Jakarta. Use the official JAKEVO platform today or book a direct consultation with me for personalized licensing support.',
      },
    },
  },
  {
    id: 'article-2',
    tag: 'OSS & NIB',
    category: {
      id: 'OSS & Legalitas Investasi',
      en: 'OSS & Business Compliance',
    },
    date: '10 Mar 2024',
    readTime: '6 min read',
    image: '/images/article-nib-cover.jpg',
    externalUrl: 'https://oss.go.id',
    externalLabel: {
      id: 'Kunjungi Portal OSS BKPM',
      en: 'Open National OSS Portal',
    },
    ctaAction: 'consultation',
    title: {
      id: 'Akselerasi Penerbitan NIB OSS-RBA bagi Pelaku Usaha Mikro & Kecil',
      en: 'Accelerating Risk-Based NIB Issuance for MSMEs via the National OSS Portal',
    },
    excerpt: {
      id: 'Strategi praktis mendapatkan Nomor Induk Berusaha (NIB) dalam hitungan menit untuk kepastian hukum, akses perbankan, dan fasilitasi sertifikasi halal.',
      en: 'Practical roadmap to obtaining a Business Identification Number (NIB) in minutes for legal certainty, banking credit access, and halal compliance.',
    },
    author: {
      name: 'Fauzi Bimo Nugroho',
      role: {
        id: 'ASN UP PMPTSP Kelurahan Bintaro, DPMPTSP DKI Jakarta',
        en: 'Civil Servant at UP PMPTSP Bintaro, DPMPTSP DKI Jakarta',
      },
      avatarText: 'FB',
    },
    content: {
      id: {
        intro: [
          'Nomor Induk Berusaha (NIB) adalah identitas tunggal bagi pelaku usaha di seluruh Indonesia yang diterbitkan resmi melalui sistem Online Single Submission (OSS) berbasis risiko (OSS-RBA) oleh Kementerian Investasi/BKPM.',
          'NIB kini berfungsi sebagai Tanda Daftar Perusahaan (TDP), Angka Pengenal Impor (API), serta akses kepabeanan sekaligus membuka peluang kemitraan formal dan permodalan perbankan.',
        ],
        sections: [
          {
            heading: '1. Memahami Klasifikasi Risiko Usaha (RBA)',
            paragraphs: [
              'Berdasarkan PP No. 5 Tahun 2021, perizinan berusaha dikelompokkan ke dalam empat tingkatan risiko:',
            ],
            bullets: [
              'Risiko Rendah: NIB berlaku langsung sebagai legalitas operasional dan komersial tanpa perlu verifikasi lanjutan.',
              'Risiko Menengah Rendah: NIB ditambah Pernyataan Mandiri Sertifikat Standar.',
              'Risiko Menengah Tinggi: NIB ditambah Sertifikat Standar yang diverifikasi oleh instansi teknis pembina.',
              'Risiko Tinggi: NIB ditambah Izin Usaha lengkap dan AMDAL/UKL-UPL yang disetujui kementerian terkait.',
            ],
          },
          {
            heading: '2. Keuntungan Utama Memiliki NIB bagi UMKM Bintaro',
            steps: [
              {
                number: '01',
                title: 'Akses Pembiayaan & Kredit Usaha Rakyat (KUR)',
                desc: 'Lembaga perbankan nasional mensyaratkan NIB aktif sebagai syarat mutlak pengajuan kredit usaha berbunga rendah.',
              },
              {
                number: '02',
                title: 'Fasilitas Sertifikasi Halal Gratis (SEHATI)',
                desc: 'Usaha kuliner dan olahan pangan ber-NIB berhak mendaftar program sertifikasi halal reguler maupun self-declare dari BPJPH Kemenag.',
              },
              {
                number: '03',
                title: 'Kepesertaan Pengadaan Pemerintah (e-Katalog LKPP)',
                desc: 'UMKM yang memiliki NIB dapat menjadi penyedia barang dan jasa resmi untuk instansi pemerintah daerah dan BUMD.',
              },
            ],
          },
          {
            heading: '3. Asistensi Penentuan KBLI 5 Digit',
            callout: {
              type: 'tip',
              title: 'Penting: Ketelitian Memilih Kode KBLI',
              text: 'Kesalahan memilih 5 digit Klasifikasi Baku Lapangan Usaha Indonesia (KBLI) dapat menghambat perizinan turunan seperti izin edar BPOM atau sertifikat laik hygiene sanitasi. Konsultasikan kode KBLI usaha Anda ke petugas UP PMPTSP Bintaro.',
            },
            paragraphs: [
              'Banyak pelaku usaha mikro ragu dalam menentukan kode KBLI yang selaras dengan model bisnisnya. Petugas kami di Kelurahan Bintaro siap membantu mencocokkan kode KBLI yang paling menguntungkan dan patuh regulasi.',
            ],
          },
        ],
        conclusion:
          'Jangan tunda legalitas usaha Anda. Dengan NIB resmi, bisnis Anda terlindungi hukum dan siap melompat naik kelas. Jadwalkan klinik NIB gratis bersama kami hari ini.',
      },
      en: {
        intro: [
          'The Business Identification Number (NIB) is the master single identity for entrepreneurs across Indonesia, officially issued via the Risk-Based Online Single Submission system (OSS-RBA) by the Ministry of Investment / BKPM.',
          'An active NIB legally replaces the legacy Company Registration Certificate (TDP), Import Identification Number (API), and customs registration while unlocking banking finance and formal supply chain contracts.',
        ],
        sections: [
          {
            heading: '1. Understanding Risk Tiers Under OSS-RBA',
            paragraphs: [
              'Under Government Regulation No. 5/2021, business licensing is governed by four progressive risk tiers:',
            ],
            bullets: [
              'Low Risk: The NIB serves directly as the definitive operational and commercial permit without post-audit delays.',
              'Medium-Low Risk: NIB accompanied by a self-declared Standard Certificate.',
              'Medium-High Risk: NIB plus a Standard Certificate verified by the relevant technical authority.',
              'High Risk: NIB supplemented by full ministry-approved operational permits and environmental clearances.',
            ],
          },
          {
            heading: '2. Strategic Benefits of NIB for Local MSMEs',
            steps: [
              {
                number: '01',
                title: 'Access to Banking Finance & Government Subsidized Credit (KUR)',
                desc: 'National commercial banks require an active NIB as a primary prerequisite for low-interest micro-loans.',
              },
              {
                number: '02',
                title: 'Free National Halal Certification Pathways (SEHATI)',
                desc: 'Food and beverage vendors with an NIB qualify for zero-fee expedited halal certification issued by BPJPH.',
              },
              {
                number: '03',
                title: 'Government Procurement Eligibility (LKPP e-Catalog)',
                desc: 'Registered MSMEs gain direct vendor accreditation to supply municipal agencies and regional state-owned enterprises.',
              },
            ],
          },
          {
            heading: '3. 5-Digit KBLI Industry Classification Guidance',
            callout: {
              type: 'tip',
              title: 'Caution: Precise KBLI Code Selection',
              text: 'Incorrect 5-digit KBLI code designation can trigger unnecessary regulatory hurdles or block downstream public health authorizations. Our Bintaro officers provide direct code mapping guidance.',
            },
            paragraphs: [
              'Many emerging micro-entrepreneurs struggle to identify the correct KBLI code matching their real-world operations. We assist applicants daily at our sub-district desk to ensure smooth compliance.',
            ],
          },
        ],
        conclusion:
          'Elevate your business legitimacy today. An official NIB establishes credible corporate standing and opens access to capital. Schedule your complimentary consultation session with me.',
      },
    },
  },
  {
    id: 'article-3',
    tag: 'FIBA 3x3 & The Forum',
    category: {
      id: 'Atlet 3x3 & Komunitas',
      en: 'FIBA 3x3 & Community',
    },
    date: '28 Feb 2024',
    readTime: '4 min read',
    image: '/images/article-basket-cover.jpg',
    externalUrl: 'https://play.fiba3x3.com',
    ctaAction: 'basketball',
    externalLabel: {
      id: 'Lihat Platform FIBA 3x3',
      en: 'Open FIBA 3x3 Platform',
    },
    title: {
      id: 'Dari Arena FIBA 3x3 ke Basket Rabu Bahagia: Menjaga Budaya Olahraga Bintaro',
      en: 'From FIBA 3x3 Courts to Basket Rabu Bahagia: Sustaining Bintaro Sports Culture',
    },
    excerpt: {
      id: 'Rekam jejak sebagai atlet FIBA 3x3 nasional (Kapolri Cup & Mandiri SSS 3x3) dan kisah membangun komunitas 150+ anggota di The Forum Bintaro.',
      en: 'Competitive journey as a FIBA 3x3 registered athlete (Kapolri Cup & Mandiri SSS 3x3) and building a 150+ member basketball hub in Bintaro.',
    },
    author: {
      name: 'Fauzi Bimo Nugroho',
      role: {
        id: 'Atlet Terdaftar FIBA 3x3 & Ketua Komunitas Basket Mi Familia & Basket Rabu Bahagia',
        en: 'FIBA 3x3 Registered Athlete & Chairman of Mi Familia & Basket Rabu Bahagia',
      },
      avatarText: 'FB',
    },
    content: {
      id: {
        intro: [
          'Kecintaan saya pada olahraga basket berawal sejak aktif di organisasi sekolah sebagai pengurus OSIS Seksi Kesegaran Jasmani dan Daya Kreasi SMPN 10 Depok (2010/2011), lalu berkembang menjadi komitmen kompetitif di kancah bola basket 3x3 nasional.',
          'Selain bertugas sebagai ASN DPMPTSP DKI Jakarta, saya tercatat sebagai atlet resmi di sistem FIBA 3x3 (play.fiba3x3.com) serta menjabat sebagai Ketua Komunitas Basket Mi Familia dan Basket Rabu Bahagia yang rutin berlatih setiap Rabu malam di The Forum Sports Hub Bintaro.',
        ],
        sections: [
          {
            heading: '1. Rekam Jejak Kompetisi Resmi FIBA 3x3',
            paragraphs: [
              'Dalam format permainan cepat 3x3 (half-court 10 menit), ketahanan fisik, pengambilan keputusan cepat, dan kerja sama tim menjadi kunci utama. Beberapa ajang resmi berlisensi FIBA 3x3 yang saya ikuti antara lain:',
            ],
            bullets: [
              'Kapolri 3x3 Basketball Cup (Edisi 2023 & 2025): Berlaga pada kategori Open Men / Umum membela tim MI FAMILIA INA dan KONCOKU INA.',
              'Mandiri SSS 3x3 Indonesia Tournament (Sirkuit Pulau Jawa 2025): Berkompetisi melawan tim-tim 3x3 terbaik lintas daerah.',
              'Terdaftar Resmi di Direktori Pemain FIBA 3x3 (play.fiba3x3.com) dengan statistik turnamen terverifikasi.',
            ],
          },
          {
            heading: '2. Format Sesi & Filosofi Basket Rabu Bahagia',
            steps: [
              {
                number: '01',
                title: 'Pemanasan Terstruktur & Drill 3x3 (20:00 - 20:20 WIB)',
                desc: 'Pemanasan dinamis, footwork, dan latihan tembakan cepat yang mengadaptasi intensitas latihan basket 3x3 agar pemain tetap bugar dan bebas cedera.',
              },
              {
                number: '02',
                title: 'Game 5-on-5 & Mini-Tournament 3x3 (20:20 - 21:45 WIB)',
                desc: 'Pertandingan dengan pembagian tim seimbang dan sistem rotasi merata agar semua anggota — baik pemula maupun pemain turnamen — mendapat menit bermain.',
              },
              {
                number: '03',
                title: 'Cooling Down & Jejaring Silaturahmi (21:45 - 22:00 WIB)',
                desc: 'Diskusi santai tepi lapangan yang mempertemukan aparatur, pengusaha lokal Bintaro, dan komunitas kreatif dalam suasana positif.',
              },
            ],
          },
          {
            heading: '3. Cara Bergabung & Prosedur RSVP',
            callout: {
              type: 'info',
              title: 'Jadwal & Lokasi Rutin',
              text: 'The Forum Sports Hub Bintaro, Jakarta Selatan. Setiap Rabu malam pukul 20:00 - 22:00 WIB. Terbuka untuk semua kalangan tanpa iuran keanggotaan tahunan.',
            },
            paragraphs: [
              'Untuk menjaga kenyamanan kapasitas lapangan (maksimal 25 pemain per sesi), silakan lakukan konfirmasi kehadiran (RSVP) langsung melalui tombol di bawah ini.',
            ],
          },
        ],
        conclusion:
          'Semangat kompetitif di arena FIBA 3x3 dan kebersamaan di Basket Rabu Bahagia saling melengkapi: menjaga tubuh tetap prima untuk terus memberi pelayanan publik terbaik bagi warga Jakarta Selatan.',
      },
      en: {
        intro: [
          'My lifelong dedication to basketball and physical culture started early as a Student Council officer for Physical Fitness & Creativity at SMPN 10 Depok (2010/2011), eventually growing into national-level 3x3 competition.',
          'Alongside my public service duties at DPMPTSP DKI Jakarta, I am an officially registered player on FIBA 3x3 (play.fiba3x3.com) and serve as Chairman of the Mi Familia and Basket Rabu Bahagia basketball communities at The Forum Sports Hub Bintaro.',
        ],
        sections: [
          {
            heading: '1. Verified FIBA 3x3 Competitive Track Record',
            paragraphs: [
              'In fast-paced 3x3 basketball, agility, split-second decision-making, and teamwork define every possession. Key FIBA-sanctioned tournaments on my record include:',
            ],
            bullets: [
              'Kapolri 3x3 Basketball Cup (2023 & 2025 Editions): Competed in the Open Men division representing MI FAMILIA INA and KONCOKU INA.',
              'Mandiri SSS 3x3 Indonesia Tournament (2025 Java Circuit): Tested against top regional 3x3 rosters across Java.',
              'Verified Player Listing on FIBA 3x3 Play (play.fiba3x3.com) documenting sanctioned event appearances.',
            ],
          },
          {
            heading: '2. Session Format & Community Values',
            steps: [
              {
                number: '01',
                title: 'Dynamic Warm-Up & 3x3 Drills (20:00 - 20:20 WIB)',
                desc: 'Structured stretching, footwork, and rapid shooting drills inspired by 3x3 tournament standards to keep everyone injury-free.',
              },
              {
                number: '02',
                title: 'Rotating 5-on-5 & 3x3 Scrimmages (20:20 - 21:45 WIB)',
                desc: 'Balanced game rotations ensuring every participant — from newcomers to competitive players — enjoys ample court time.',
              },
              {
                number: '03',
                title: 'Cool Down & Fellowship Hangout (21:45 - 22:00 WIB)',
                desc: 'Post-game hangout uniting civil servants, Bintaro founders, and neighborhood residents in warm fellowship.',
              },
            ],
          },
          {
            heading: '3. How to Join & RSVP Protocol',
            callout: {
              type: 'info',
              title: 'Schedule & Venue',
              text: 'The Forum Sports Hub Bintaro, South Jakarta. Every Wednesday night from 20:00 to 22:00 WIB. Open to all skill levels with zero annual membership dues.',
            },
            paragraphs: [
              'To maintain ideal court rotation (capped at 25 players per evening), please confirm your attendance in advance via the RSVP button below.',
            ],
          },
        ],
        conclusion:
          'Competitive grit on the FIBA 3x3 court and community fellowship at Basket Rabu Bahagia fuel each other — keeping energy high to serve South Jakarta citizens every day.',
      },
    },
  },
];
