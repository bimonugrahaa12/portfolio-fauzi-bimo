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
    image: '/images/jakevo-portal.jpg',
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
    image: '/images/oss-portal.jpg',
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
    tag: 'The Forum Bintaro',
    category: {
      id: 'Komunitas & Olahraga',
      en: 'Community & Sports Culture',
    },
    date: '28 Feb 2024',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=900',
    ctaAction: 'basketball',
    externalLabel: {
      id: 'Konfirmasi Hadir (RSVP)',
      en: 'RSVP for Next Session',
    },
    title: {
      id: 'Membangun Sinergi Komunitas & Budaya Sehat Lewat Basket Rabu Bahagia',
      en: 'Building Community Synergy & Healthy Living via Basket Rabu Bahagia',
    },
    excerpt: {
      id: 'Kisah di balik komunitas basket mingguan yang menghubungkan 150+ aparatur, pelaku usaha, dan warga Bintaro di The Forum Sports Hub.',
      en: 'The story behind the weekly basketball community bridging 150+ civil servants, entrepreneurs, and local residents at The Forum Sports Hub.',
    },
    author: {
      name: 'Fauzi Bimo Nugroho',
      role: {
        id: 'Founder & Community Lead Basket Rabu Bahagia',
        en: 'Founder & Community Lead, Basket Rabu Bahagia',
      },
      avatarText: 'FB',
    },
    content: {
      id: {
        intro: [
          'Kesehatan jasmani dan silaturahmi yang hangat adalah pondasi kehidupan yang seimbang di tengah dinamika metropolitan Jakarta. Dari pemikiran sederhana inilah Basket Rabu Bahagia didirikan.',
          'Setiap hari Rabu malam pukul 20:00 - 22:00 WIB, puluhan aparatur sipil negara, pemilik usaha rintisan, atlet amatir, dan pemuda warga Bintaro berkumpul di lapangan indoor The Forum Sports Hub untuk bermain basket dengan penuh sukacita.',
        ],
        sections: [
          {
            heading: '1. Filosofi & Tiga Nilai Pokok Kami',
            paragraphs: [
              'Basket Rabu Bahagia bukan semata tentang skor di papan pertandingan, melainkan tentang membangun ekosistem persaudaraan yang suportif dan inklusif:',
            ],
            bullets: [
              'Bermain dengan Gembira: Lapangan adalah tempat melepas penat kerja, tanpa ego atau perselisihan.',
              'Inklusivitas Tinggi: Terbuka untuk semua tingkatan keahlian, mulai dari yang baru belajar dribble hingga pemain veteran berpengalaman.',
              'Jejaring & Kolaborasi Positif: Pertemuan mingguan menjadi ruang santai mendiskusikan peluang kolaborasi bisnis lokal dan silaturahmi antar warga.',
            ],
          },
          {
            heading: '2. Format Sesi & Fasilitas Pertandingan',
            steps: [
              {
                number: '01',
                title: 'Pemanasan Terstruktur & Drill Dasar (20:00 - 20:20 WIB)',
                desc: 'Pemanasan bersama, dynamic stretching, dan drill menembak ringan untuk mencegah cedera fisik.',
              },
              {
                number: '02',
                title: 'Mini Game 5-on-5 Rotasi Terbuka (20:20 - 21:45 WIB)',
                desc: 'Pertandingan 10 menitan dengan pembagian tim yang seimbang dan sistem rotasi merata agar semua anggota mendapatkan menit bermain.',
              },
              {
                number: '03',
                title: 'Cooling Down & Silaturahmi (21:45 - 22:00 WIB)',
                desc: 'Sesi pendinginan, evaluasi santai, dan ramah tamah menikmati hidangan minuman hangat di tepi lapangan.',
              },
            ],
          },
          {
            heading: '3. Cara Bergabung & Prosedur RSVP',
            callout: {
              type: 'info',
              title: 'Jadwal & Lokasi Rutin',
              text: 'The Forum Sports Hub Bintaro, Jl. Bintaro Utama, Pesanggrahan, Jakarta Selatan. Sesi rutin diadakan setiap Rabu malam pukul 20:00 WIB. Pendaftaran dibuka untuk umum tanpa dipungut iuran tahunan member.',
            },
            paragraphs: [
              'Untuk menjaga kenyamanan kapasitas lapangan (maksimal 25 pemain per sesi), setiap peserta dimohon melakukan konfirmasi kehadiran (RSVP) melalui formulir yang tersedia di situs ini.',
            ],
          },
        ],
        conclusion:
          'Mari hidup sehat dan bangun jejaring persahabatan yang kuat. Sampai jumpa di lapangan The Forum Sports Hub hari Rabu malam nanti!',
      },
      en: {
        intro: [
          'Physical wellness and warm fellowship are the cornerstones of balanced urban living in metropolitan Jakarta. From this simple conviction, Basket Rabu Bahagia was born.',
          'Every Wednesday night from 20:00 to 22:00 WIB, civil servants, startup founders, amateur athletes, and neighborhood residents converge at the indoor arena of The Forum Sports Hub Bintaro for basketball and camaraderie.',
        ],
        sections: [
          {
            heading: '1. Our Core Pillars & Philosophy',
            paragraphs: [
              'Basket Rabu Bahagia transcends scoreboard competition to foster an uplifting, ego-free community environment:',
            ],
            bullets: [
              'Joy-Driven Play: The court is a safe sanctuary to decompress from work stress with zero conflict.',
              'Universal Inclusivity: Open to all skill tiers, from absolute beginners to seasoned court veterans.',
              'Authentic Networking: Weekly court gatherings organically spark business partnerships, civic dialogues, and genuine friendships.',
            ],
          },
          {
            heading: '2. Session Format & Court Amenities',
            steps: [
              {
                number: '01',
                title: 'Dynamic Warm-Up & Shooting Drills (20:00 - 20:20 WIB)',
                desc: 'Structured stretching routines and guided passing drills engineered to prevent muscle strain.',
              },
              {
                number: '02',
                title: 'Rotating 5-on-5 Mini Games (20:20 - 21:45 WIB)',
                desc: 'Balanced 10-minute game rotations ensuring every participant enjoys equal playing minutes.',
              },
              {
                number: '03',
                title: 'Cool Down & Fellowship Hangout (21:45 - 22:00 WIB)',
                desc: 'Post-game cool down and casual refreshments courtside connecting members in friendly conversation.',
              },
            ],
          },
          {
            heading: '3. How to Participate & RSVP Protocol',
            callout: {
              type: 'info',
              title: 'Time & Venue Details',
              text: 'The Forum Sports Hub Bintaro, South Jakarta. Every Wednesday night at 20:00 WIB. No annual membership dues required.',
            },
            paragraphs: [
              'To ensure an optimal court experience (capped at 25 active players per evening), participants are encouraged to RSVP in advance using the booking modal on this website.',
            ],
          },
        ],
        conclusion:
          'Embrace a healthier, more active lifestyle and expand your circle of friends. See you on the court at The Forum Sports Hub this Wednesday!',
      },
    },
  },
];
