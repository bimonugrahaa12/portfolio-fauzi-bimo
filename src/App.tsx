import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { BasketballCommunity } from './components/BasketballCommunity';
import { ConsultationForm } from './components/ConsultationForm';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-[#08090D] text-slate-100 flex flex-col selection:bg-cyan-500 selection:text-white">
      {/* Top Floating Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Hero Section with Wolfpixel Visual Dribbble Styling */}
        <Hero />

        {/* 3 Core Pillars: Perizinan & Nonperizinan, Fasilitasi Investasi, Konsultasi */}
        <Services />

        {/* Web Development Portfolio for Investment Promotion */}
        <Projects />

        {/* Basketball Community: Basket Rabu Bahagia (The Forum Sports Hub Bintaro) */}
        <BasketballCommunity />

        {/* Supabase-integrated Consultation & Public Service Booking Form */}
        <ConsultationForm />

        {/* Testimonials from UMKM and Community */}
        <Testimonials />
      </main>

      {/* Footer with Office Info, Instagram, and GitHub Links */}
      <Footer />
    </div>
  );
}

export default App;
