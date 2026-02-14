import Navigation from '../components/Navigation';
import HeroSection from '../components/HeroSection';
import FeatureBoxes from '../components/FeatureBoxes';
import CTABoxes from '../components/CTABoxes';
import OrbitalCTASection from '../components/OrbitalCTASection';
import CompaniesSection from '../components/CompaniesSection';
import CTABanner from '../components/CTABanner';
import ContactForm from '../components/ContactForm';
import PricingSection from '../components/PricingSection';
import FAQSection from '../components/FAQSection';
import TestimonialsSection from '../components/TestimonialsSection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="bg-[#18181C] min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <section id="features"><FeatureBoxes /></section>
        <TestimonialsSection />
        <section id="pricing"><PricingSection /></section>
        <FAQSection />
        <CTABoxes />
        <OrbitalCTASection />
        <CompaniesSection />
        <CTABanner />
        <section id="contact"><ContactForm /></section>
      </main>
      <Footer />
    </div>
  );
}
