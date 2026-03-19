import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingContactButton from './components/ui/FloatingContactButton';
import Newsletter from './components/ui/Newsletter';
import ScrollIndicator from './components/ui/ScrollIndicator';
import Home from './pages/Home';
import AboutSection from './components/sections/AboutSection';
import AccommodationsSection from './components/sections/AccommodationsSection';
import ExperiencesSection from './components/sections/ExperiencesSection';
import GallerySection from './components/sections/GallerySection';
import DiningSection from './components/sections/DiningSection';
import WellnessSection from './components/sections/WellnessSection';
import TestimonialsSection from './components/sections/TestimonialsSection';
import BookingSection from './components/sections/BookingSection';
import FAQSection from './components/sections/FAQSection';
import LocationSection from './components/sections/LocationSection';
import './styles/scroll.css';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <div className="app-container">
        <Navbar />
        <main>
          <Home />
          <ScrollIndicator />
          <AboutSection />
          <AccommodationsSection />
          <ExperiencesSection />
          <GallerySection />
          <DiningSection />
          <WellnessSection />
          <TestimonialsSection />
          <BookingSection />
          <FAQSection />
          <LocationSection />
        </main>
        <Newsletter />
        <Footer />
        <FloatingContactButton />
      </div>
    </ThemeProvider>
  );
}

export default App;
