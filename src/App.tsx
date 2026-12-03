import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { ClinicStoryAndTestimonials } from './components/ClinicStoryAndTestimonials';
import { BookingSection } from './components/BookingSection';
import { LocationContactSection } from './components/LocationContactSection';
import { Footer } from './components/Footer';
import { FloatingActionsAndChatbot } from './components/FloatingActionsAndChatbot';
import { PodiatryService } from './data/clinicData';

export default function App() {
  const [preselectedService, setPreselectedService] = useState<PodiatryService | null>(null);
  const [mapQuotaExceeded, setMapQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => {
      setMapQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  const scrollToBooking = () => {
    const el = document.getElementById('reservar');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceForBooking = (service: PodiatryService) => {
    setPreselectedService(service);
    scrollToBooking();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFD] text-[#252669]">
      {/* Non-intrusive Google Maps Platform Demo Key Quota Banner */}
      {mapQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar onBookClick={scrollToBooking} />

      <main className="flex-1">
        <HeroSection onBookClick={scrollToBooking} />
        <ServicesSection onSelectServiceForBooking={handleSelectServiceForBooking} />
        <ClinicStoryAndTestimonials onBookClick={scrollToBooking} />
        <BookingSection preselectedService={preselectedService} />
        <LocationContactSection mapQuotaExceeded={mapQuotaExceeded} />
      </main>

      <Footer />

      <FloatingActionsAndChatbot onBookClick={scrollToBooking} />
    </div>
  );
}
