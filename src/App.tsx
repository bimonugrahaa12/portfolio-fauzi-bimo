import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AppProvider } from './context/AppContext';
import { ScrollProgress } from './components/ScrollProgress';
import { ClickEffect } from './components/ClickEffect';
import { GlobalBackground } from './components/GlobalBackground';
import { BasketballCourtGame } from './components/BasketballCourtGame';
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
import { ErrorBoundary } from './components/ErrorBoundary';
import { ServerError500 } from './components/ServerError500';

/**
 * Active Server 500 Maintenance / Offline Switch:
 * Set VITE_SERVER_DOWN=false in Vercel Environment Variables (or change FORCE_SERVER_500 to false)
 * to restore normal portfolio mode anytime.
 */
const FORCE_SERVER_500 = import.meta.env.VITE_SERVER_DOWN !== 'false';

function isError500Route(): boolean {
  if (FORCE_SERVER_500) return true;
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.replace(/\/+$/, '');
  const params = new URLSearchParams(window.location.search);
  return path === '/500' || params.get('error') === '500';
}

function AppContent() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingTab, setBookingTab] = useState<'consultation' | 'basketball'>('consultation');
  const [bookingSession, setBookingSession] = useState(0);
  const [showServerError, setShowServerError] = useState<boolean>(() => isError500Route());

  const handleOpenBooking = (type: 'consultation' | 'basketball' = 'consultation') => {
    setBookingTab(type);
    setBookingSession((prev) => prev + 1);
    setBookingModalOpen(true);
  };

  if (showServerError) {
    return (
      <ServerError500
        isServerOffline={FORCE_SERVER_500}
        onRetry={() => {
          window.history.replaceState({}, '', '/');
          setShowServerError(false);
        }}
        onGoHome={() => {
          window.history.replaceState({}, '', '/');
          setShowServerError(false);
        }}
      />
    );
  }

  return (
    <div className="min-h-dvh bg-[#F5F6F8] dark:bg-[#090B10] text-[#111111] dark:text-[#EDEDF0] flex flex-col selection:bg-[#111111] dark:selection:bg-white selection:text-white dark:selection:text-black relative overflow-x-clip transition-colors duration-300">
      {/* Global Civic Architectural Grid + FIBA 3x3 Half-Court + Interactive Canvas */}
      <GlobalBackground />

      {/* Desktop/PC Interactive Basketball Cursor + Hoop Scoring Mini-Game */}
      <BasketballCourtGame />

      {/* Scroll Progress Bar with dark mode support */}
      <ScrollProgress />

      {/* Global Click Ripple Effect with dark mode support */}
      <ClickEffect />

      {/* Top Floating Minimalist Navbar with Language & Theme toggles */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Content Sections with bilingual and dark mode support */}
      <main className="relative z-10 flex-grow">
        {/* Hero Section */}
        <Hero onOpenBooking={handleOpenBooking} />

        {/* About Me Section */}
        <AboutMe onOpenBooking={handleOpenBooking} />

        {/* Featured Showcase Cards */}
        <ShowcaseCards onSelectProject={() => handleOpenBooking('consultation')} />

        {/* Explore My Journey */}
        <JourneyTimeline onOpenBooking={handleOpenBooking} />

        {/* Exclusive Consultation Banner */}
        <ConsultationBanner onOpenBooking={() => handleOpenBooking('consultation')} />

        {/* Latest Works */}
        <LatestWorks onOpenBooking={handleOpenBooking} />

        {/* Design Insights & Trends */}
        <InsightsBlog onOpenBooking={handleOpenBooking} />
      </main>

      {/* Dark Footer with copyable email & social links */}
      <div className="relative z-10">
        <Footer onOpenBooking={handleOpenBooking} />
      </div>

      {/* Interactive Supabase Consultation & Basketball RSVP Modal */}
      <BookingModal
        key={bookingSession}
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        initialTab={bookingTab}
      />
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <ErrorBoundary>
          <AppContent />
        </ErrorBoundary>
      </AppProvider>
    </MotionConfig>
  );
}

export default App;
