import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductsSection } from './components/ProductsSection';
import { ServicesSection } from './components/ServicesSection';
import { ReviewsCarousel } from './components/ReviewsCarousel';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

/**
 * Swara Enterprises — Mobile & Accessories Storefront
 * Sawarde, Ratnagiri (415606), Maharashtra
 */
export default function App() {
  return (
    <div className="min-h-screen bg-[#FAFAF9] text-slate-900">
      <Navbar />

      <main>
        <Hero />
        <ProductsSection />
        <ServicesSection />
        <ReviewsCarousel />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
