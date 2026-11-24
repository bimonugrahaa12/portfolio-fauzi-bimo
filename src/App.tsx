import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutMe } from './components/AboutMe';
import { ShowcaseCards } from './components/ShowcaseCards';
import { JourneyTimeline } from './components/JourneyTimeline';
import { ConsultationBanner } from './components/ConsultationBanner';
import { LatestWorks } from './components/LatestWorks';
import { InsightsBlog } from './components/InsightsBlog';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';

export function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingTab, setBookingTab] = useState<'consultation' | 'basketball'>('consultation');

  const handleOpenBooking = (type: 'consultation' | 'basketball' = 'consultation') => {
    setBookingTab(type);
    setBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F7F7F8] text-[#111111] flex flex-col selection:bg-[#111111] selection:text-white">
      {/* Top Floating Minimalist Navbar */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Content Sections strictly matching wolfpixel Dribbble aesthetic */}
      <main className="flex-grow">
        {/* Hero Section: +200 / +50 counters, huge "Hello", subtitle, portrait cutout */}
        <Hero onOpenBooking={handleOpenBooking} />

        {/* About Me Section: Bento grid, 120% metric, avatar card, experience highlights */}
        <AboutMe onOpenBooking={handleOpenBooking} />

        {/* Featured Showcase: 3 warm beige minimal cards */}
        <ShowcaseCards onSelectProject={() => handleOpenBooking('consultation')} />

        {/* Explore My Journey: Timeline rows + featured 3-image preview card */}
        <JourneyTimeline onOpenBooking={handleOpenBooking} />

        {/* Exclusive Consultation Banner (Dark Container) */}
        <ConsultationBanner onOpenBooking={() => handleOpenBooking('consultation')} />

        {/* Latest Works: 3-column portfolio grid */}
        <LatestWorks onOpenBooking={() => handleOpenBooking('consultation')} />

        {/* Design Insights & Trends: 3-column editorial cards */}
        <InsightsBlog />
      </main>

      {/* Dark Footer with "Got a Vision?", giant email header & social links */}
      <Footer onOpenBooking={handleOpenBooking} />

      {/* Interactive Supabase Consultation & Basketball RSVP Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        initialTab={bookingTab}
      />
    </div>
  );
}

export default App;
