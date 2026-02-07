import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navigation from './components/Navigation';
import HeroSection from './sections/HeroSection';
import ManifestoSection from './sections/ManifestoSection';
import ServicesSection from './sections/ServicesSection';
import WorkSection from './sections/WorkSection';
import StatsSection from './sections/StatsSection';
import ContactSection from './sections/ContactSection';
import FooterSection from './sections/FooterSection';

gsap.registerPlugin(ScrollTrigger);

function App() {
  // Refresh ScrollTrigger on load
  useEffect(() => {
    ScrollTrigger.refresh();
  }, []);

  return (
    <>
      {/* Grain Overlay */}
      <div className="grain-overlay" />

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className="relative">
        <HeroSection />
        <div id="about">
          <ManifestoSection />
        </div>
        <div id="services">
          <ServicesSection />
        </div>
        <div id="work">
          <WorkSection />
        </div>
        <StatsSection />
        <div id="contact">
          <ContactSection />
        </div>
        <FooterSection />
      </main>
    </>
  );
}

export default App;