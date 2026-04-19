import { Navbar } from './components/Navbar';
import { ModernHero } from './components/ModernHero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { ModernFooter } from './components/ModernFooter';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <ModernHero />
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <TestimonialsSection />
      <ContactSection />
      <ModernFooter />
    </div>
  );
}