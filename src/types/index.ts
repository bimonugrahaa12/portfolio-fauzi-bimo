export interface ServiceDetail {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: 'perizinan' | 'investasi' | 'konsultasi';
  icon: string;
  points: string[];
  ctaText: string;
  badge: string;
}

export interface PortfolioWebProject {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  stats: string;
  liveUrl?: string;
  githubUrl: string;
  highlights: string[];
}

export interface ConsultationFormState {
  fullName: string;
  phoneNumber: string;
  email: string;
  businessName?: string;
  serviceType: 'NIB_OSS' | 'IZIN_DAERAH' | 'KONSULTASI_INVESTASI' | 'PENDAMPINGAN_UMKM' | 'LAINNYA';
  preferredDate: string;
  notes: string;
}

export interface BasketballRsvpState {
  fullName: string;
  whatsappNumber: string;
  instagramHandle?: string;
  sessionDate: string; // e.g., "Rabu, 20:00 WIB"
  position: 'Point Guard' | 'Shooting Guard' | 'Small Forward' | 'Power Forward' | 'Center' | 'Casual / All-Around';
  attendanceStatus: 'Hadir' | 'Tentatif';
  notes?: string;
}

export interface TestimonialMessage {
  id: string;
  name: string;
  roleOrBusiness: string;
  message: string;
  date: string;
  rating: number;
}
