import React from 'react';
import { motion } from 'framer-motion';
import Section from '../layout/Section';
import './AboutSection.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

const AboutSection = () => {
  return (
    <Section id="about-preview" className="home-about-section">
      <div className="home-about-grid">
        <motion.div 
          className="home-about-content"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.span variants={itemVariants} className="section-subtitle text-gradient">
            Our Story
          </motion.span>
          <motion.h2 
            variants={itemVariants}
            className="home-about-title"
          >
            A Sanctuary Crafted by Nature
          </motion.h2>
          <motion.p variants={itemVariants} className="home-about-desc">
            Born from a vision to create the ultimate retreat without disrupting the delicate balance of nature, Forest Bliss Resort is where modern luxury meets the timeless beauty of the ancient woodlands.
          </motion.p>
          <motion.p variants={itemVariants} className="home-about-desc">
            We invite you to disconnect from the noise of the modern world and reconnect with the profound silence of the forest.
          </motion.p>
          
          <motion.div variants={itemVariants} className="home-about-cta">
            <a href="/about" className="btn btn-outline">
              <span className="btn-text">Discover More</span>
            </a>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="home-about-image-container"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <img 
            src="https://images.unsplash.com/photo-1542718610-a1d656d1884c?q=80&w=2070&auto=format&fit=crop" 
            alt="Forest aesthetic view" 
            className="home-about-image"
          />
        </motion.div>
      </div>
    </Section>
  );
};

export default AboutSection;
