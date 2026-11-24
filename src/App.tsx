import { useState } from 'react';
import { ScrollProgress } from './components/ScrollProgress';
import { ClickEffect } from './components/ClickEffect';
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
    <div className="min-h-screen bg-[#F7F7F8] text-[#111111] flex flex-col selection:bg-[#111111] selection:text-white relative">
      {/* Scroll Progress Bar at the top of the viewport */}
      <ScrollProgress />

      {/* Global Click Ripple Effect on every click */}
      <ClickEffect />

      {/* Top Floating Minimalist Navbar with active pill & spring physics */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Content Sections with scroll reveals and micro-interactions */}
      <main className="flex-grow">
        {/* Hero Section: +200 / +50 counters, huge "Hello", subtitle, floating portrait */}
        <Hero onOpenBooking={handleOpenBooking} />

        {/* About Me Section: Bento grid, 120% metric, avatar card, animated arrow SVG */}
        <AboutMe onOpenBooking={handleOpenBooking} />

        {/* Featured Showcase: 3 warm beige minimal cards with magnetic hover */}
        <ShowcaseCards onSelectProject={() => handleOpenBooking('consultation')} />

        {/* Explore My Journey: Timeline rows with animated accordion expansion */}
        <JourneyTimeline onOpenBooking={handleOpenBooking} />

        {/* Exclusive Consultation Banner with glowing backdrop & spring button */}
        <ConsultationBanner onOpenBooking={() => handleOpenBooking('consultation')} />

        {/* Latest Works: 3-column portfolio grid with animated sliding filter pills */}
        <LatestWorks onOpenBooking={() => handleOpenBooking('consultation')} />

        {/* Design Insights & Trends: 3-column editorial cards with hover zoom */}
        <InsightsBlog />
      </main>

      {/* Dark Footer with "Got a Vision?", copyable email feedback & social links */}
      <Footer onOpenBooking={handleOpenBooking} />

      {/* Interactive Supabase Consultation & Basketball RSVP Modal with spring entrance */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        initialTab={bookingTab}
      />
    </div>
  );
}

export default App;
