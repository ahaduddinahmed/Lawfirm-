/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutCompany from './components/AboutCompany';
import Testimonials from './components/Testimonials';
import PracticeAreas from './components/PracticeAreas';
import ServicesDetail from './components/ServicesDetail';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  // Smooth scroll handler
  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      // Offset calculated to account for fixed header menu height
      const headerOffset = 70;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Tracking scrolled section to highlight relevant Nav items on the fly
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'contact'];
      const scrollPosition = window.scrollY + 180; // Offset window position to pick highlight early

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen text-slate-800 bg-slate-50 flex flex-col font-sans selection:bg-gold-500/20 selection:text-gold-700">
      
      {/* Dynamic Header */}
      <Header onNavClick={handleNavClick} activeSection={activeSection} />

      {/* Main Single Page Layout Container */}
      <main className="flex-grow">
        {/* Hero Area */}
        <Hero 
          onLearnMoreClick={() => handleNavClick('about')} 
          onPhoneClick={() => handleNavClick('contact')} 
        />

        {/* Practice Areas */}
        <PracticeAreas />

        {/* How we deal with the law (About) */}
        <AboutCompany onContactClick={() => handleNavClick('contact')} />

        {/* Client feedback */}
        <Testimonials />

        {/* Service Details with image/bullets */}
        <ServicesDetail />

        {/* Contact details & reservation scheduler */}
        <ContactSection />
      </main>

      {/* Footer copyright */}
      <Footer />
    </div>
  );
}

