import React from 'react';
import Navbar from './components/Navbar';
import PartnerConsultingSection from './components/PartnerConsultingSection';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import TargetUserSection from './components/TargetUserSection';
import ServiceInfoSection from './components/ServiceInfoSection';
import ProcessSection from './components/ProcessSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <TargetUserSection />
        <ServiceInfoSection />
        <ProcessSection />
        <ContactSection />
        <PartnerConsultingSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
