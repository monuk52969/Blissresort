import React from 'react';
import HeroSection from '../components/home/HeroSection';
import MarqueeSection from '../components/home/MarqueeSection';
import AboutSection from '../components/home/AboutSection';
import FeaturesSection from '../components/home/FeaturesSection';

const Home = () => {
  return (
    <>
      <HeroSection />
      {/* <MarqueeSection /> */}
      <AboutSection />
      <FeaturesSection />
    </>
  );
};

export default Home;
