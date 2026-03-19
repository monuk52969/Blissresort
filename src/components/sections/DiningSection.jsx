import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { UtensilsCrossed, Users, Clock } from 'lucide-react';
import { useFadeInUp, useStaggerReveal, useScrollTriggerRefresh } from '../../hooks/useGSAP';
import './DiningSection.css';

const diningVenues = [
  {
    id: 1,
    name: 'Forest Grill',
    cuisine: 'Contemporary Fusion',
    image: 'https://images.unsplash.com/photo-1504674900769-7c35b4487ac4?w=600&h=400&fit=crop',
    description: 'Outdoor grilling with forest views and signature smoke-infused dishes',
    capacity: '80 guests',
    hours: '12pm - 11pm'
  },
  {
    id: 2,
    name: 'Canopy Cafe',
    cuisine: 'Light Bites & Coffee',
    image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&h=400&fit=crop',
    description: 'Casual all-day cafe with artisan coffee and fresh pastries',
    capacity: '60 guests',
    hours: '7am - 9pm'
  },
  {
    id: 3,
    name: 'Wellness Kitchen',
    cuisine: 'Organic & Plant-Based',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop',
    description: 'Health-conscious cuisine featuring local organic ingredients',
    capacity: '40 guests',
    hours: '6am - 8pm'
  },
  {
    id: 4,
    name: 'Riverside Fine Dining',
    cuisine: 'French Gastronomy',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop',
    description: 'Elegant dining experience with river views and tasting menus',
    capacity: '50 guests',
    hours: '6pm - 11pm'
  }
];

const DiningSection = () => {
  const sectionRef = useRef(null);

  // Apply GSAP animations
  useFadeInUp({ duration: 0.8, delay: 0.1, stagger: 0.1 });
  useStaggerReveal({ duration: 0.6, itemDelay: 0.1 });
  useScrollTriggerRefresh([]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="dining" className="dining-section-scroll">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Culinary Experiences</h2>
          <p className="section-subtitle">Savor exquisite dining in breathtaking forest settings</p>
        </motion.div>

        <motion.div
          className="dining-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {diningVenues.map((venue) => (
            <motion.div
              key={venue.id}
              variants={itemVariants}
              className="dining-card"
              whileHover={{ y: -10 }}
            >
              <div className="dining-image-wrapper">
                <img src={venue.image} alt={venue.name} className="dining-image" />
              </div>

              <div className="dining-info">
                <div>
                  <h3 className="venue-name">{venue.name}</h3>
                  <p className="cuisine-type">{venue.cuisine}</p>
                  <p className="venue-description">{venue.description}</p>
                </div>

                <div className="venue-details">
                  <div className="detail">
                    <Users size={16} />
                    <span>{venue.capacity}</span>
                  </div>
                  <div className="detail">
                    <Clock size={16} />
                    <span>{venue.hours}</span>
                  </div>
                </div>

                <button className="reserve-btn">Reserve Table</button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default DiningSection;
