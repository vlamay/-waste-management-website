import HeroSection from './components/HeroSection';
import ContainerTypes from './components/ContainerTypes';
import ServicesSection from './components/ServicesSection';
import ProcessSection from './components/ProcessSection';
import BookingModal from './components/BookingModal';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ContainerTypes />
      <ServicesSection />
      <ProcessSection />
      <BookingModal />
    </>
  );
}
