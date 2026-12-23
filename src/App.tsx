import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ServiceModal } from './components/ServiceModal';
import { WhyChooseSection } from './components/WhyChooseSection';
import { ReviewsSection } from './components/ReviewsSection';
import { GallerySection } from './components/GallerySection';
import { BookingSection } from './components/BookingSection';
import { JournalSection } from './components/JournalSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import {
  SALON_INFO,
  type ServiceCategory,
  type ServiceItem,
} from './data/salonData';

export default function App() {
  const [activeServiceCategory, setActiveServiceCategory] = useState<
    ServiceCategory | 'all'
  >('all');
  const [inspectedService, setInspectedService] = useState<ServiceItem | null>(
    null
  );
  const [selectedBookingService, setSelectedBookingService] = useState('');

  const handleBookService = (serviceTitle: string) => {
    setSelectedBookingService(serviceTitle);
    setInspectedService(null);
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#F8F5EF]">
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection
          activeCategory={activeServiceCategory}
          onCategoryChange={setActiveServiceCategory}
          onSelectService={setInspectedService}
          onQuickBook={handleBookService}
        />
        <WhyChooseSection />
        <ReviewsSection />
        <GallerySection />
        <BookingSection
          selectedService={selectedBookingService}
          onSelectedServiceChange={setSelectedBookingService}
        />
        <JournalSection />
        <ContactSection />
      </main>

      <Footer onJumpCategory={setActiveServiceCategory} />

      <ServiceModal
        service={inspectedService}
        onClose={() => setInspectedService(null)}
        onBookService={handleBookService}
      />

      {/* Single compact WhatsApp concierge trigger (respects <=15% mobile sticky cap) */}
      <a
        href={`https://wa.me/${SALON_INFO.whatsappDigits}?text=${encodeURIComponent(
          `Hello ${SALON_INFO.name}, I would like to book an appointment.`
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Sparkle Matrix Salon"
        className="fixed right-5 bottom-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF77] bg-[#0B0B0B] text-[#D4AF77] shadow-lg transition-colors duration-200 hover:bg-[#D4AF77] hover:text-[#0B0B0B]"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
      </a>
    </div>
  );
}
