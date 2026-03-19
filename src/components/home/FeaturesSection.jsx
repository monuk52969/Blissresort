import React from 'react';
import { motion } from 'framer-motion';
import { Tent, Sparkles, Utensils, Map, Wifi, Bell } from 'lucide-react';
import Section from '../layout/Section';
import './FeaturesSection.css';

const features = [
  {
    icon: <Tent size={24} className="feature-icon-svg" />,
    title: 'Luxury Cabins',
    description: 'Immerse yourself in nature without sacrificing comfort. Our architectural cabins offer panoramic forest views.'
  },
  {
    icon: <Sparkles size={24} className="feature-icon-svg" />,
    title: 'Healing Wellness Spa',
    description: 'Rejuvenate your body and mind with our exclusive therapies utilizing locally sourced botanicals and minerals.'
  },
  {
    icon: <Utensils size={24} className="feature-icon-svg" />,
    title: 'Gourmet Dining',
    description: 'Savor world-class cuisine prepared by our award-winning chefs using organic, farm-to-table ingredients.'
  },
  {
    icon: <Map size={24} className="feature-icon-svg" />,
    title: 'Guided Wilderness Trails',
    description: 'Explore the ancient woodlands with our expert guides, uncovering hidden waterfalls and local wildlife.'
  },
  {
    icon: <Wifi size={24} className="feature-icon-svg" />,
    title: 'Seamless Connectivity',
    description: 'Though you are deep in the forest, stay connected with complimentary high-speed Starlink WiFi.'
  },
  {
    icon: <Bell size={24} className="feature-icon-svg" />,
    title: '24/7 Concierge',
    description: 'Our dedicated staff is always available to curate the perfect experience, from private dinners to excursions.'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

const FeaturesSection = () => {
  return (
    <Section id="features" className="features-section">
      <div className="features-header">
        <motion.span 
          className="section-subtitle text-gradient"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Exclusive Amenities
        </motion.span>
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Experience Nature's <br/> Finest Luxury.
        </motion.h2>
        <motion.p 
          className="section-description"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          We've curated an array of world-class amenities designed to seamlessly blend raw wilderness with unparalleled comfort and sophistication.
        </motion.p>
      </div>

      <motion.div 
        className="features-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
      >
        {features.map((feature, index) => (
          <motion.div 
            key={index} 
            className="feature-card glass"
            variants={itemVariants}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
          >
            <div className="feature-icon-wrapper">
              {feature.icon}
            </div>
            <h3 className="feature-title">{feature.title}</h3>
            <p className="feature-description">{feature.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
};

export default FeaturesSection;
